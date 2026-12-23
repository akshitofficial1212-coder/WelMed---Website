// ==============================================================================
// WelMed Client API & Supabase Interaction Service
// ==============================================================================

export interface AwarenessArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  category: string;
  status: "draft" | "published" | "archived";
  created_at: string;
  updated_at: string;
}

export interface LookupSuccessResponse {
  generalInsight: string;
  googleReviewUrl: string;
  displayName?: string;
  clinicName?: string;
}

export interface LookupErrorResponse {
  error: string;
}

export type LookupResult = LookupSuccessResponse | LookupErrorResponse;

export interface DoctorProfile {
  id: string;
  display_name: string;
  clinic_name: string | null;
  medical_license: string;
  status: "pending" | "active" | "suspended";
  created_at: string;
  updated_at: string;
}

export interface DoctorSecurityCode {
  id: string;
  doctor_id: string;
  code_digest: string;
  code_label: string | null;
  general_insight: string;
  google_review_url: string;
  status: "active" | "revoked";
  expires_at: string | null;
  created_at: string;
  updated_at: string;
  revoked_at: string | null;
  raw_code?: string;
}

export interface SecurityCodeLookupEvent {
  id: string;
  security_code_id: string | null;
  doctor_id: string | null;
  result: "success" | "invalid" | "revoked" | "expired" | "rate_limited";
  request_source: "mobile_app" | "website";
  client_ip_hash: string | null;
  created_at: string;
}

export interface DoctorSession {
  access_token: string;
  token_type: string;
  expires_in: number;
  user: {
    id: string;
    email: string;
  };
}

export interface SupabaseStatus {
  connected: boolean;
  url: string | null;
  mode: "service_role" | "anon" | "local";
  lastChecked: string;
  error: string | null;
  tableCounts: Record<string, number>;
}

export interface AdminDbState {
  doctor_profiles: DoctorProfile[];
  doctor_security_codes: (DoctorSecurityCode & { code_digest_preview: string })[];
  security_code_lookup_events: SecurityCodeLookupEvent[];
  awareness_content: AwarenessArticle[];
  activeSessionsCount: number;
  pepperConfigured: boolean;
  supabaseStatus?: SupabaseStatus;
}

const DOCTOR_TOKEN_STORAGE_KEY = "welmed_doc_auth_token";
const DOCTOR_PROFILE_STORAGE_KEY = "welmed_doc_profile";

export const api = {
  // 1. Public Awareness Content
  async getAwarenessArticles(): Promise<AwarenessArticle[]> {
    try {
      const res = await fetch("/api/awareness");
      if (!res.ok) throw new Error("Failed to fetch awareness content");
      const data = await res.json();
      return data.articles || [];
    } catch (err) {
      console.warn("Using fallback awareness articles:", err);
      return [];
    }
  },

  // 2. Patient Mobile App Lookup Endpoint
  async lookupSecurityCode(securityCode: string): Promise<LookupResult> {
    try {
      const res = await fetch("/functions/v1/lookup-security-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ securityCode }),
      });
      return await res.json();
    } catch (err) {
      return { error: "This security code is unavailable." };
    }
  },

  // 3. Doctor Supabase Auth & Session Storage
  getStoredSession(): { token: string | null; profile: DoctorProfile | null } {
    const token = localStorage.getItem(DOCTOR_TOKEN_STORAGE_KEY);
    const profileStr = localStorage.getItem(DOCTOR_PROFILE_STORAGE_KEY);
    let profile: DoctorProfile | null = null;
    if (profileStr) {
      try {
        profile = JSON.parse(profileStr);
      } catch {}
    }
    return { token, profile };
  },

  storeSession(session: DoctorSession, profile: DoctorProfile) {
    localStorage.setItem(DOCTOR_TOKEN_STORAGE_KEY, session.access_token);
    localStorage.setItem(DOCTOR_PROFILE_STORAGE_KEY, JSON.stringify(profile));
  },

  clearSession() {
    localStorage.removeItem(DOCTOR_TOKEN_STORAGE_KEY);
    localStorage.removeItem(DOCTOR_PROFILE_STORAGE_KEY);
  },

  // Doctor Login
  async doctorLogin(email: string, password: string): Promise<{ session: DoctorSession; profile: DoctorProfile }> {
    const res = await fetch("/api/doctor/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Login failed");
    }

    this.storeSession(data.session, data.profile);
    return data;
  },

  // Doctor Registration
  async doctorRegister(payload: {
    email: string;
    password: string;
    display_name?: string;
    clinic_name?: string;
    medical_license?: string;
  }): Promise<{ session: DoctorSession; profile: DoctorProfile }> {
    const res = await fetch("/api/doctor/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Registration failed");
    }

    this.storeSession(data.session, data.profile);
    return data;
  },

  // Get Doctor Profile
  async getDoctorProfile(token: string): Promise<DoctorProfile> {
    const res = await fetch("/api/doctor/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load profile");
    return data.profile;
  },

  // Get Doctor Security Code
  async getDoctorCode(token: string): Promise<DoctorSecurityCode | null> {
    const res = await fetch("/api/doctor/codes", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load security code");
    return data.code;
  },

  // Create Security Code (returns rawCode only once!)
  async createDoctorCode(
    token: string,
    payload: { general_insight: string; google_review_url: string; code_label?: string }
  ): Promise<{ rawCode: string; code: DoctorSecurityCode; message: string }> {
    const res = await fetch("/api/doctor/codes/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to create security code");
    return data;
  },

  // Update Insight & Review Link
  async updateDoctorCode(
    token: string,
    id: string,
    payload: { general_insight?: string; google_review_url?: string; code_label?: string }
  ): Promise<{ code: DoctorSecurityCode; message: string }> {
    const res = await fetch(`/api/doctor/codes/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to update code");
    return data;
  },

  // Revoke / Deactivate Code
  async revokeDoctorCode(token: string, id: string): Promise<{ code: DoctorSecurityCode; message: string }> {
    const res = await fetch(`/api/doctor/codes/${id}/revoke`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to revoke code");
    return data;
  },

  // Regenerate Code (returns new rawCode once)
  async regenerateDoctorCode(token: string, id: string): Promise<{ rawCode: string; code: DoctorSecurityCode; message: string }> {
    const res = await fetch(`/api/doctor/codes/${id}/regenerate`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to regenerate code");
    return data;
  },

  // Doctor Lookup Telemetry / Audit Events
  async getDoctorLookupEvents(token: string): Promise<SecurityCodeLookupEvent[]> {
    const res = await fetch("/api/doctor/events", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load events");
    return data.events || [];
  },

  // Admin DB Inspector
  async getAdminDbState(adminKey?: string): Promise<AdminDbState> {
    const key = adminKey || localStorage.getItem("welmed_admin_key") || "";
    const res = await fetch("/api/admin/db-state", {
      headers: key ? { "x-admin-key": key } : {},
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load database state");
    return data;
  },

  // Admin Supabase Status
  async getSupabaseStatus(adminKey?: string): Promise<SupabaseStatus> {
    const key = adminKey || localStorage.getItem("welmed_admin_key") || "";
    const res = await fetch("/api/admin/supabase-status", {
      headers: key ? { "x-admin-key": key } : {},
    });
    const data = await res.json();
    return data;
  },

  // Push / Sync Local Database State into Supabase Tables
  async syncToSupabase(adminKey?: string): Promise<{ message: string; results: any[]; supabaseStatus: SupabaseStatus }> {
    const key = adminKey || localStorage.getItem("welmed_admin_key") || "";
    const res = await fetch("/api/admin/sync-to-supabase", {
      method: "POST",
      headers: key ? { "x-admin-key": key } : {},
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to sync to Supabase");
    return data;
  },

  // Configure Supabase on-the-fly
  async configureSupabase(url: string, key: string, adminKey?: string): Promise<{ status: SupabaseStatus; healthy: boolean; message: string }> {
    const admKey = adminKey || localStorage.getItem("welmed_admin_key") || "";
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (admKey) headers["x-admin-key"] = admKey;
    const res = await fetch("/api/admin/configure-supabase", {
      method: "POST",
      headers,
      body: JSON.stringify({ url, key }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to configure Supabase");
    return data;
  },

  // Reset Demo Seed
  async resetDemoData(adminKey?: string): Promise<void> {
    const key = adminKey || localStorage.getItem("welmed_admin_key") || "";
    await fetch("/api/admin/reset-demo", {
      method: "POST",
      headers: key ? { "x-admin-key": key } : {},
    });
  },

  // Get Database Safeguards & Project Separation Status
  async getDatabaseSafeguards(adminKey?: string): Promise<any> {
    const key = adminKey || localStorage.getItem("welmed_admin_key") || "";
    const res = await fetch("/api/admin/database-safeguards", {
      headers: key ? { "x-admin-key": key } : {},
    });
    return await res.json();
  },

  // Comprehensive Supabase Storage Verification
  async verifySupabaseStorage(adminKey?: string): Promise<{
    configured: boolean;
    connected: boolean;
    supabaseUrl: string | null;
    mode: string;
    storageLocation: string;
    latencyMs?: number;
    localCounts: Record<string, number>;
    remoteCounts: Record<string, number> | null;
    inSync: boolean;
    remoteRecordsSample?: any;
    testQueryOk?: boolean;
    diagnostics: {
      lastChecked: string;
      error?: string;
      statusMessage?: string;
      recommendation?: string;
    };
    verifiedOnRemote: boolean;
  }> {
    const key = adminKey || localStorage.getItem("welmed_admin_key") || "";
    const res = await fetch("/api/admin/verify-supabase-storage", {
      headers: key ? { "x-admin-key": key } : {},
    });
    const data = await res.json();
    return data;
  },
};
