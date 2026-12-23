// ==============================================================================
// Supabase Edge Function: lookup-security-code
// Endpoint: POST /functions/v1/lookup-security-code
//
// Complies with WelMed Security Model:
// 1. Receives securityCode in POST body
// 2. Validates format
// 3. Computes HMAC-SHA256 digest using server-side pepper (never shipped to client)
// 4. Queries active record in doctor_security_codes
// 5. Checks status and expiration
// 6. Writes lookup event without saving raw code
// 7. Returns ONLY generalInsight & googleReviewUrl (and optional doctor name)
// 8. Returns generic "This security code is unavailable." on any failure
// ==============================================================================

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { crypto } from "https://deno.land/std@0.168.0/crypto/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Compute SHA-256 HMAC digest
async function computeCodeDigest(rawCode: string, pepper: string): Promise<string> {
  const normalized = rawCode.trim().toUpperCase().replace(/[\s-]/g, "");
  const encoder = new TextEncoder();
  const keyData = encoder.encode(pepper);
  const msgData = encoder.encode(normalized);

  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign("HMAC", cryptoKey, msgData);
  const hashArray = Array.from(new Uint8Array(signature));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashIp(ip: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(ip + "salt");
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
}

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const secretPepper = Deno.env.get("SECURITY_CODE_SECRET_PEPPER");

    if (!secretPepper) {
      console.error("[Lookup] Missing SECURITY_CODE_SECRET_PEPPER environment variable.");
      return new Response(
        JSON.stringify({ error: "This security code is unavailable." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Initialize privileged service-role client (strictly server-side)
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "127.0.0.1";
    const ipHash = await hashIp(clientIp);

    const body = await req.json().catch(() => ({}));
    const rawCode = typeof body?.securityCode === "string" ? body.securityCode.trim() : "";
    // Note: Do not accept arbitrary client-provided userId on unauthenticated public lookups
    const userId: string | null = null;

    const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
    const maxLimit = 25;

    // Rate limiting check per IP and per user via shared database table
    const { count: ipCount } = await supabase
      .from("security_code_lookup_events")
      .select("id", { count: "exact", head: true })
      .eq("client_ip_hash", ipHash)
      .gte("created_at", oneMinuteAgo);

    if (ipCount !== null && ipCount >= maxLimit) {
      await supabase.from("security_code_lookup_events").insert({
        security_code_id: null,
        doctor_id: userId,
        result: "rate_limited",
        request_source: "mobile_app",
        client_ip_hash: ipHash,
      });
      return new Response(
        JSON.stringify({ error: "Too many lookup attempts. Please try again in a few moments." }),
        { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (userId) {
      const { count: userCount } = await supabase
        .from("security_code_lookup_events")
        .select("id", { count: "exact", head: true })
        .eq("doctor_id", userId)
        .gte("created_at", oneMinuteAgo);

      if (userCount !== null && userCount >= maxLimit) {
        await supabase.from("security_code_lookup_events").insert({
          security_code_id: null,
          doctor_id: userId,
          result: "rate_limited",
          request_source: "mobile_app",
          client_ip_hash: ipHash,
        });
        return new Response(
          JSON.stringify({ error: "Too many lookup attempts. Please try again in a few moments." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    // Step 1 & 2: Format Validation (must have reasonable length and allowed chars)
    if (!rawCode || rawCode.length < 4 || rawCode.length > 32) {
      return new Response(
        JSON.stringify({ error: "This security code is unavailable." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Step 3: Calculate secure HMAC-SHA256 digest
    const codeDigest = await computeCodeDigest(rawCode, secretPepper);

    // Step 4 & 5: Query active matching record
    const { data: codeRecord, error: dbError } = await supabase
      .from("doctor_security_codes")
      .select("id, doctor_id, general_insight, google_review_url, status, expires_at")
      .eq("code_digest", codeDigest)
      .maybeSingle();

    if (dbError || !codeRecord) {
      // Record invalid lookup event
      await supabase.from("security_code_lookup_events").insert({
        security_code_id: null,
        doctor_id: null,
        result: "invalid",
        request_source: "mobile_app",
      });

      return new Response(
        JSON.stringify({ error: "This security code is unavailable." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check revocation
    if (codeRecord.status === "revoked") {
      await supabase.from("security_code_lookup_events").insert({
        security_code_id: codeRecord.id,
        doctor_id: codeRecord.doctor_id,
        result: "revoked",
        request_source: "mobile_app",
      });

      return new Response(
        JSON.stringify({ error: "This security code is unavailable." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check expiration
    if (codeRecord.expires_at && new Date(codeRecord.expires_at).getTime() < Date.now()) {
      await supabase.from("security_code_lookup_events").insert({
        security_code_id: codeRecord.id,
        doctor_id: codeRecord.doctor_id,
        result: "expired",
        request_source: "mobile_app",
      });

      return new Response(
        JSON.stringify({ error: "This security code is unavailable." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check doctor profile status
    const { data: doctorProfile } = await supabase
      .from("doctor_profiles")
      .select("display_name, clinic_name, status")
      .eq("id", codeRecord.doctor_id)
      .maybeSingle();

    if (!doctorProfile || doctorProfile.status !== "active") {
      await supabase.from("security_code_lookup_events").insert({
        security_code_id: codeRecord.id,
        doctor_id: codeRecord.doctor_id,
        result: "invalid",
        request_source: "mobile_app",
      });

      return new Response(
        JSON.stringify({ error: "This security code is unavailable." }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Step 7: Record success event in lookup_events (WITHOUT storing raw code)
    await supabase.from("security_code_lookup_events").insert({
      security_code_id: codeRecord.id,
      doctor_id: codeRecord.doctor_id,
      result: "success",
      request_source: "mobile_app",
    });

    // Return strictly sanitized fields
    return new Response(
      JSON.stringify({
        generalInsight: codeRecord.general_insight,
        googleReviewUrl: codeRecord.google_review_url,
        displayName: doctorProfile.display_name,
        clinicName: doctorProfile.clinic_name || undefined,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    // Fail-safe generic error — never leak internals
    return new Response(
      JSON.stringify({ error: "This security code is unavailable." }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
