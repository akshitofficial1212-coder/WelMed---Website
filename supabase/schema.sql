-- ==============================================================================
-- WelMed — Production PostgreSQL Schema & Security Policies for Supabase
-- Copy and paste this directly into the Supabase SQL Editor and click "Run"
-- ==============================================================================

-- 0. Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ------------------------------------------------------------------------------
-- 1. DOCTOR PROFILES TABLE (Stores Doctor Information & Public Profile Data)
-- NOTE: For security isolation, authentication credentials should be stored
-- in `doctor_accounts` or Supabase `auth.users`. The `password_hash` column
-- on this table is preserved solely for backward migration compatibility and
-- is never exposed to public or client-side queries.
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.doctor_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE,
  password_hash TEXT, -- Deprecated for client reads: use doctor_accounts or auth.users
  display_name TEXT NOT NULL,
  clinic_name TEXT,
  medical_license TEXT,
  status TEXT NOT NULL CHECK (status IN ('pending', 'active', 'suspended')) DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ensure columns exist if table was already created in PostgreSQL
ALTER TABLE public.doctor_profiles ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.doctor_profiles ADD COLUMN IF NOT EXISTS password_hash TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_doctor_profiles_email ON public.doctor_profiles(LOWER(email));
CREATE INDEX IF NOT EXISTS idx_doctor_profiles_status ON public.doctor_profiles(status);

-- Enable Row Level Security
ALTER TABLE public.doctor_profiles ENABLE ROW LEVEL SECURITY;

-- Idempotent RLS Policies for doctor_profiles
DROP POLICY IF EXISTS "Doctors can read own profile" ON public.doctor_profiles;
CREATE POLICY "Doctors can read own profile"
  ON public.doctor_profiles FOR SELECT TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Doctors can update own profile" ON public.doctor_profiles;
CREATE POLICY "Doctors can update own profile"
  ON public.doctor_profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Service role has full access to doctor_profiles" ON public.doctor_profiles;
CREATE POLICY "Service role has full access to doctor_profiles"
  ON public.doctor_profiles FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 1B. DOCTOR ACCOUNTS TABLE (Dedicated SQL Credentials & Email Auth Table)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.doctor_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  doctor_id UUID REFERENCES public.doctor_profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_doctor_accounts_email ON public.doctor_accounts(LOWER(email));
ALTER TABLE public.doctor_accounts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Service role has full access to doctor_accounts" ON public.doctor_accounts;
CREATE POLICY "Service role has full access to doctor_accounts"
  ON public.doctor_accounts FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 2. DOCTOR SECURITY CODES TABLE (Stores SHA-256 HMAC digest only; NO raw codes)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.doctor_security_codes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  doctor_id UUID NOT NULL REFERENCES public.doctor_profiles(id) ON DELETE CASCADE,
  code_digest TEXT NOT NULL UNIQUE,
  code_label TEXT,
  general_insight TEXT NOT NULL CHECK (length(trim(general_insight)) > 0 AND length(general_insight) <= 280),
  google_review_url TEXT CHECK (google_review_url IS NULL OR google_review_url ~* '^https://'),
  status TEXT NOT NULL CHECK (status IN ('active', 'revoked')) DEFAULT 'active',
  expires_at TIMESTAMPTZ CHECK (expires_at IS NULL OR expires_at > created_at),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ
);

-- Fast lookup indexes
CREATE INDEX IF NOT EXISTS idx_doctor_security_codes_digest ON public.doctor_security_codes(code_digest);
CREATE INDEX IF NOT EXISTS idx_doctor_security_codes_doctor ON public.doctor_security_codes(doctor_id);
CREATE INDEX IF NOT EXISTS idx_doctor_security_codes_status ON public.doctor_security_codes(status);

-- Database-level constraint: exactly one active security code per doctor
CREATE UNIQUE INDEX IF NOT EXISTS idx_one_active_code_per_doctor 
ON public.doctor_security_codes (doctor_id) 
WHERE (status = 'active');

-- Enable Row Level Security
ALTER TABLE public.doctor_security_codes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Doctors can select own codes" ON public.doctor_security_codes;
CREATE POLICY "Doctors can select own codes"
  ON public.doctor_security_codes FOR SELECT TO authenticated
  USING (doctor_id = auth.uid());

DROP POLICY IF EXISTS "Doctors can insert own codes" ON public.doctor_security_codes;
CREATE POLICY "Doctors can insert own codes"
  ON public.doctor_security_codes FOR INSERT TO authenticated
  WITH CHECK (
    doctor_id = auth.uid() AND
    EXISTS (SELECT 1 FROM public.doctor_profiles WHERE id = auth.uid() AND status = 'active')
  );

DROP POLICY IF EXISTS "Doctors can update own codes" ON public.doctor_security_codes;
CREATE POLICY "Doctors can update own codes"
  ON public.doctor_security_codes FOR UPDATE TO authenticated
  USING (doctor_id = auth.uid())
  WITH CHECK (doctor_id = auth.uid());

DROP POLICY IF EXISTS "Service role has full access to doctor_security_codes" ON public.doctor_security_codes;
CREATE POLICY "Service role has full access to doctor_security_codes"
  ON public.doctor_security_codes FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 3. SECURITY CODE LOOKUP EVENTS TABLE (Audit Log)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.security_code_lookup_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  security_code_id UUID REFERENCES public.doctor_security_codes(id) ON DELETE SET NULL,
  doctor_id UUID REFERENCES public.doctor_profiles(id) ON DELETE SET NULL,
  result TEXT NOT NULL CHECK (result IN ('success', 'invalid', 'revoked', 'expired', 'rate_limited')),
  request_source TEXT NOT NULL CHECK (request_source IN ('mobile_app', 'website')) DEFAULT 'mobile_app',
  client_ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for lookup metrics
CREATE INDEX IF NOT EXISTS idx_lookup_events_doctor ON public.security_code_lookup_events(doctor_id, created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.security_code_lookup_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Doctors can view own lookup events" ON public.security_code_lookup_events;
CREATE POLICY "Doctors can view own lookup events"
  ON public.security_code_lookup_events FOR SELECT TO authenticated
  USING (doctor_id = auth.uid());

DROP POLICY IF EXISTS "Service role can insert lookup events" ON public.security_code_lookup_events;
CREATE POLICY "Service role can insert lookup events"
  ON public.security_code_lookup_events FOR INSERT TO service_role
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 4. AWARENESS CONTENT TABLE (Public Health Articles)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.awareness_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  summary TEXT,
  body TEXT NOT NULL,
  category TEXT DEFAULT 'general',
  status TEXT NOT NULL CHECK (status IN ('draft', 'published', 'archived')) DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for published content
CREATE INDEX IF NOT EXISTS idx_awareness_content_published ON public.awareness_content(status, created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.awareness_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published awareness content" ON public.awareness_content;
CREATE POLICY "Public can read published awareness content"
  ON public.awareness_content FOR SELECT TO anon, authenticated
  USING (status = 'published');

DROP POLICY IF EXISTS "Service role has full access to awareness_content" ON public.awareness_content;
CREATE POLICY "Service role has full access to awareness_content"
  ON public.awareness_content FOR ALL TO service_role
  USING (true)
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 5. AUTOMATIC TIMESTAMP TRIGGER
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS update_doctor_profiles_timestamp ON public.doctor_profiles;
CREATE TRIGGER update_doctor_profiles_timestamp
  BEFORE UPDATE ON public.doctor_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS update_doctor_security_codes_timestamp ON public.doctor_security_codes;
CREATE TRIGGER update_doctor_security_codes_timestamp
  BEFORE UPDATE ON public.doctor_security_codes
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS update_doctor_accounts_timestamp ON public.doctor_accounts;
CREATE TRIGGER update_doctor_accounts_timestamp
  BEFORE UPDATE ON public.doctor_accounts
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS update_awareness_content_timestamp ON public.awareness_content;
CREATE TRIGGER update_awareness_content_timestamp
  BEFORE UPDATE ON public.awareness_content
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 6. PROTECTED DATABASE RPC: lookup_security_code
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.lookup_security_code(
  p_code_digest TEXT,
  p_source TEXT DEFAULT 'mobile_app',
  p_ip_hash TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_record RECORD;
  v_doctor RECORD;
  v_now TIMESTAMPTZ := NOW();
BEGIN
  SELECT * INTO v_record
  FROM public.doctor_security_codes
  WHERE code_digest = p_code_digest;

  IF NOT FOUND THEN
    INSERT INTO public.security_code_lookup_events (security_code_id, doctor_id, result, request_source, client_ip_hash)
    VALUES (NULL, NULL, 'invalid', p_source, p_ip_hash);
    RETURN jsonb_build_object('error', 'This security code is unavailable.');
  END IF;

  IF v_record.status = 'revoked' THEN
    INSERT INTO public.security_code_lookup_events (security_code_id, doctor_id, result, request_source, client_ip_hash)
    VALUES (v_record.id, v_record.doctor_id, 'revoked', p_source, p_ip_hash);
    RETURN jsonb_build_object('error', 'This security code is unavailable.');
  END IF;

  IF v_record.expires_at IS NOT NULL AND v_record.expires_at < v_now THEN
    INSERT INTO public.security_code_lookup_events (security_code_id, doctor_id, result, request_source, client_ip_hash)
    VALUES (v_record.id, v_record.doctor_id, 'expired', p_source, p_ip_hash);
    RETURN jsonb_build_object('error', 'This security code is unavailable.');
  END IF;

  SELECT display_name, clinic_name, status INTO v_doctor
  FROM public.doctor_profiles
  WHERE id = v_record.doctor_id;

  IF NOT FOUND OR v_doctor.status != 'active' THEN
    INSERT INTO public.security_code_lookup_events (security_code_id, doctor_id, result, request_source, client_ip_hash)
    VALUES (v_record.id, v_record.doctor_id, 'invalid', p_source, p_ip_hash);
    RETURN jsonb_build_object('error', 'This security code is unavailable.');
  END IF;

  INSERT INTO public.security_code_lookup_events (security_code_id, doctor_id, result, request_source, client_ip_hash)
  VALUES (v_record.id, v_record.doctor_id, 'success', p_source, p_ip_hash);

  RETURN jsonb_build_object(
    'generalInsight', v_record.general_insight,
    'googleReviewUrl', v_record.google_review_url,
    'displayName', v_doctor.display_name,
    'clinicName', v_doctor.clinic_name
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.lookup_security_code(TEXT, TEXT, TEXT) TO anon, authenticated, service_role;
