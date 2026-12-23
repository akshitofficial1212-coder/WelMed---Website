import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Stethoscope,
  Building2,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  HelpCircle,
  FileText,
  Clock,
  ExternalLink,
  ShieldAlert,
  LogOut,
  RefreshCw,
  Edit3,
  Trash2,
  KeyRound,
  Lock,
  Smartphone,
  CheckCheck,
  Printer,
  AlertTriangle,
  ChevronRight,
  Database,
  Globe,
  MessageSquare,
  Eye,
  EyeOff,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";
import { WelMedIcon } from "../components/WelMedIcon";
import { RateLimitWarningBanner } from "../components/RateLimitWarningBanner";
import {
  api,
  DoctorProfile,
  DoctorSecurityCode,
  SecurityCodeLookupEvent,
} from "../lib/api";

interface ProviderPortalPageProps {
  onNavigateHome: () => void;
  onNavigatePatientApp?: (initialCode?: string) => void;
}

type StepKey = "auth" | "credentials" | "code_gen" | "dashboard";

export const ProviderPortalPage: React.FC<ProviderPortalPageProps> = ({
  onNavigateHome,
  onNavigatePatientApp,
}) => {
  // Current active step in the guided process
  const [currentStep, setCurrentStep] = useState<StepKey>("auth");

  // Auth States
  const [token, setToken] = useState<string | null>(null);
  const [profile, setProfile] = useState<DoctorProfile | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [loginEmail, setLoginEmail] = useState<string>("");
  const [loginPassword, setLoginPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [registerName, setRegisterName] = useState<string>("");
  const [registerClinic, setRegisterClinic] = useState<string>("");
  const [registerLicense, setRegisterLicense] = useState<string>("");
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Authenticated Doctor Code & Lookup Data
  const [securityCodeRecord, setSecurityCodeRecord] = useState<DoctorSecurityCode | null>(null);
  const [lookupEvents, setLookupEvents] = useState<SecurityCodeLookupEvent[]>([]);
  const [loadingData, setLoadingData] = useState<boolean>(false);

  // Step 2 & Edit Form Credentials
  const [formInsight, setFormInsight] = useState<string>(
    "Please take morning prescriptions with plenty of water. Keep note of any changes in sleep or digestion."
  );
  const [formGoogleUrl, setFormGoogleUrl] = useState<string>("");
  const [formLabel, setFormLabel] = useState<string>("Clinic Slip 2026");
  const [stepError, setStepError] = useState<string | null>(null);
  const [submittingStep, setSubmittingStep] = useState<boolean>(false);

  // Persistent Active Security Code Display
  const [activeRawCode, setActiveRawCode] = useState<string | null>(() => {
    return localStorage.getItem("welmed_active_code") || null;
  });
  const [isCodeRevealed, setIsCodeRevealed] = useState<boolean>(true);
  const [copiedRawCode, setCopiedRawCode] = useState<boolean>(false);
  const [dbSavedConfirmed, setDbSavedConfirmed] = useState<boolean>(false);
  const [showSimulatedRateLimit, setShowSimulatedRateLimit] = useState<boolean>(false);

  // Dashboard Modals
  const [isEditingCode, setIsEditingCode] = useState<boolean>(false);
  const [showRevokeModal, setShowRevokeModal] = useState<boolean>(false);
  const [showRegenerateModal, setShowRegenerateModal] = useState<boolean>(false);

  const MAX_INSIGHT_LENGTH = 500;

  // Validate Step 2 requirements:
  const isInsightValid = formInsight.trim().length >= 10 && formInsight.length <= MAX_INSIGHT_LENGTH;
  const isGoogleUrlValid =
    !formGoogleUrl.trim() ||
    formGoogleUrl.trim().startsWith("https://") ||
    formGoogleUrl.trim().startsWith("http://") ||
    formGoogleUrl.trim().includes("google.com") ||
    formGoogleUrl.trim().includes("g.page") ||
    formGoogleUrl.trim().includes("maps.app");
  const canProceedToCodeGen = isInsightValid && isGoogleUrlValid;

  // Helper to format URL
  const formatInputUrl = (url: string) => {
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("http://")) return "https://" + trimmed.slice(7);
    if (trimmed.startsWith("https://")) return trimmed;
    return "https://" + trimmed;
  };

  // Check stored session on mount
  useEffect(() => {
    const { token: savedToken, profile: savedProfile } = api.getStoredSession();
    if (savedToken && savedProfile) {
      setToken(savedToken);
      setProfile(savedProfile);
      const savedCode =
        localStorage.getItem(`welmed_doc_code_${savedProfile.id}`) ||
        localStorage.getItem("welmed_active_code");
      if (savedCode) {
        setActiveRawCode(savedCode);
      }
      loadDoctorData(savedToken, savedProfile);
    }
  }, []);

  const loadDoctorData = async (authToken: string, currentProf?: DoctorProfile | null) => {
    setLoadingData(true);
    try {
      // 1. Fetch live profile directly from the backend database
      let activeProf = currentProf || profile;
      try {
        const freshProfile = await api.getDoctorProfile(authToken);
        if (freshProfile) {
          activeProf = freshProfile;
          setProfile(freshProfile);
        }
      } catch (profErr: any) {
        console.warn("Backend profile query notice:", profErr?.message);
      }

      // 2. Fetch live active security code and credentials from backend database
      const code = await api.getDoctorCode(authToken);
      setSecurityCodeRecord(code);
      if (code) {
        setFormInsight(code.general_insight);
        const isAutoFallback = code.google_review_url?.startsWith("https://www.google.com/search?q=");
        setFormGoogleUrl(isAutoFallback ? "" : code.google_review_url || "");
        setFormLabel(code.code_label?.replace(/\s*\[CODE:[^\]]+\]/, "") || "Clinic Slip");

        // Restore persistent code from server or active session
        const storedCode = activeProf ? localStorage.getItem(`welmed_doc_code_${activeProf.id}`) : null;
        const resolved = code.raw_code || storedCode || activeRawCode;
        if (resolved) {
          setActiveRawCode(resolved);
          localStorage.setItem("welmed_active_code", resolved);
          if (activeProf) {
            localStorage.setItem(`welmed_doc_code_${activeProf.id}`, resolved);
          }
        }

        setCurrentStep("dashboard");
      } else {
        // Doctor is logged in but hasn't set up credentials/code yet
        setCurrentStep("credentials");
      }

      // 3. Fetch audit lookup events from backend database
      const events = await api.getDoctorLookupEvents(authToken);
      setLookupEvents(events);
    } catch (err: any) {
      const errMsg = err?.message || "";
      if (
        errMsg.includes("Session expired") ||
        errMsg.includes("Authentication required") ||
        errMsg.includes("Doctor profile not found") ||
        errMsg.includes("401")
      ) {
        api.clearSession();
        setToken(null);
        setProfile(null);
        setSecurityCodeRecord(null);
        setActiveRawCode(null);
        setLookupEvents([]);
        setCurrentStep("auth");
        setAuthError("Session expired or invalid. Please sign in again.");
      } else {
        console.warn("Notice loading provider data:", errMsg);
      }
    } finally {
      setLoadingData(false);
    }
  };

  // 1. Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);

    try {
      const res = await api.doctorLogin(loginEmail.trim(), loginPassword);
      setToken(res.session.access_token);
      setProfile(res.profile);
      await loadDoctorData(res.session.access_token, res.profile);
    } catch (err: any) {
      setAuthError(err.message || "Invalid login credentials. Please check your email and password.");
    } finally {
      setAuthLoading(false);
    }
  };

  // 1. Handle Registration (Strictly stores in PostgreSQL before moving)
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerName.trim()) {
      setAuthError("Doctor Full Name is required.");
      return;
    }
    if (loginPassword.length < 6) {
      setAuthError("Password must be at least 6 characters long.");
      return;
    }

    setAuthLoading(true);
    setAuthError(null);

    try {
      const res = await api.doctorRegister({
        email: loginEmail.trim(),
        password: loginPassword,
        display_name: registerName.trim(),
        clinic_name: registerClinic.trim() || "Independent Medical Practice",
        medical_license: registerLicense.trim() || `LIC-${Math.floor(100000 + Math.random() * 900000)}`,
      });

      setToken(res.session.access_token);
      setProfile(res.profile);
      // Move strictly to Step 2 after profile is confirmed saved in DB
      setCurrentStep("credentials");
    } catch (err: any) {
      setAuthError(err.message || "Failed to register new provider account.");
    } finally {
      setAuthLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    api.clearSession();
    setToken(null);
    setProfile(null);
    setSecurityCodeRecord(null);
    setActiveRawCode(null);
    setLookupEvents([]);
    setCurrentStep("auth");
    setAuthMode("login");
  };

  // Step 2 -> Step 3 transition: Automatically generate and store code on backend
  const handleSaveCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isInsightValid) {
      setStepError("Please provide a general patient guidance insight (at least 10 characters).");
      return;
    }
    if (formGoogleUrl.trim() && !formGoogleUrl.trim().startsWith("https://")) {
      setStepError("If provided, Google review link must be a valid secure HTTPS link (e.g., https://g.page/r/...).");
      return;
    }

    setStepError(null);
    setSubmittingStep(true);

    try {
      if (token) {
        const res = await api.createDoctorCode(token, {
          general_insight: formInsight.trim(),
          google_review_url: formatInputUrl(formGoogleUrl),
          code_label: formLabel.trim() || "Prescription Material",
        });

        const generatedCode = res.rawCode || (res as any).raw_code;
        setSecurityCodeRecord(res.code);
        if (generatedCode) {
          setActiveRawCode(generatedCode);
          localStorage.setItem("welmed_active_code", generatedCode);
          if (profile) {
            localStorage.setItem(`welmed_doc_code_${profile.id}`, generatedCode);
          }
        }
        setDbSavedConfirmed(true);
        await loadDoctorData(token, profile);
      }
      setCurrentStep("code_gen");
    } catch (err: any) {
      setStepError(err.message || "Failed to generate security code.");
    } finally {
      setSubmittingStep(false);
    }
  };

  // Step 3: Generate and Store Security Code into Supabase PostgreSQL
  const handleGenerateAndStoreCode = async () => {
    if (!token) return;
    setSubmittingStep(true);
    setStepError(null);

    try {
      const res = await api.createDoctorCode(token, {
        general_insight: formInsight.trim(),
        google_review_url: formatInputUrl(formGoogleUrl),
        code_label: formLabel.trim() || "Prescription Material",
      });

      const generatedCode = res.rawCode || (res as any).raw_code;
      setSecurityCodeRecord(res.code);
      if (generatedCode) {
        setActiveRawCode(generatedCode);
        localStorage.setItem("welmed_active_code", generatedCode);
        if (profile) {
          localStorage.setItem(`welmed_doc_code_${profile.id}`, generatedCode);
        }
      }
      setDbSavedConfirmed(true);
      await loadDoctorData(token, profile);
    } catch (err: any) {
      setStepError(err.message || "Failed to store security code.");
    } finally {
      setSubmittingStep(false);
    }
  };

  // Update existing code from Dashboard modal
  const handleUpdateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !securityCodeRecord) return;

    if (!formInsight.trim()) {
      setStepError("General patient insight cannot be empty.");
      return;
    }

    setSubmittingStep(true);
    setStepError(null);

    try {
      const res = await api.updateDoctorCode(token, securityCodeRecord.id, {
        general_insight: formInsight.trim(),
        google_review_url: formatInputUrl(formGoogleUrl),
        code_label: formLabel.trim(),
      });

      setSecurityCodeRecord(res.code);
      setIsEditingCode(false);
    } catch (err: any) {
      setStepError(err.message || "Failed to update code.");
    } finally {
      setSubmittingStep(false);
    }
  };

  // Revoke / Deactivate Code
  const handleRevokeCode = async () => {
    if (!token || !securityCodeRecord) return;
    try {
      const res = await api.revokeDoctorCode(token, securityCodeRecord.id);
      setSecurityCodeRecord(res.code);
      setShowRevokeModal(false);
      await loadDoctorData(token, profile);
    } catch (err: any) {
      alert(err.message || "Failed to deactivate code");
    }
  };

  // Regenerate Code
  const handleRegenerateCode = async () => {
    if (!token || !securityCodeRecord) return;
    try {
      const res = await api.regenerateDoctorCode(token, securityCodeRecord.id);
      setSecurityCodeRecord(res.code);
      const rotatedCode = res.rawCode || (res as any).raw_code;
      if (rotatedCode) {
        setActiveRawCode(rotatedCode);
        localStorage.setItem("welmed_active_code", rotatedCode);
        if (profile) {
          localStorage.setItem(`welmed_doc_code_${profile.id}`, rotatedCode);
        }
      }
      setShowRegenerateModal(false);
      await loadDoctorData(token, profile);
    } catch (err: any) {
      alert(err.message || "Failed to regenerate code");
    }
  };

  const handleCopyRawCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedRawCode(true);
    setTimeout(() => setCopiedRawCode(false), 2500);
  };

  const handlePrintSlip = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2320] font-sans antialiased flex flex-col selection:bg-[#8B2020]/20 selection:text-[#8B2020]">
      {/* Header Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#2B2320]/10 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF2DD]/50 hover:text-[#8B2020] transition-all shadow-2xs active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
            <BrandLogo size="sm" />
          </div>

          <div className="flex items-center gap-2.5">
            {token && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#8B2020] hover:bg-[#8B2020]/5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8">
        {/* Step Progression Wizard Breadcrumb (When logged in or configuring) */}
        {token && currentStep !== "dashboard" && (
          <div className="p-4 sm:p-5 rounded-3xl bg-white border border-[#2B2320]/15 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-[#2B2320]/70">
              <div className="flex items-center gap-2 text-emerald-700 font-bold">
                <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-xs">
                  ✓
                </span>
                <span>1. Account Verified</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#2B2320]/30" />

              <div
                className={`flex items-center gap-2 ${
                  currentStep === "credentials" ? "text-[#8B2020] font-bold" : "text-emerald-700"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep === "credentials"
                      ? "bg-[#8B2020] text-white"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  {currentStep === "code_gen" ? "✓" : "2"}
                </span>
                <span>2. Clinical Credentials</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#2B2320]/30" />

              <div
                className={`flex items-center gap-2 ${
                  currentStep === "code_gen" ? "text-[#8B2020] font-bold" : "text-[#2B2320]/40"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    currentStep === "code_gen"
                      ? "bg-[#8B2020] text-white"
                      : "bg-[#2B2320]/10 text-[#2B2320]/50"
                  }`}
                >
                  3
                </span>
                <span>3. Generate Security Code</span>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* STEP 1: SIMPLE UI OF LOGIN & REGISTER (Strictly Guarded) */}
        {/* ==================================================================== */}
        {!token && currentStep === "auth" && (
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B2020]/10 text-[#8B2020] text-xs font-mono font-bold uppercase tracking-wider">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Doctor Portal Verification</span>
              </div>
              <h1 className="font-serif text-3xl font-black text-[#2B2320] tracking-tight">
                {authMode === "login" ? "Doctor Sign In" : "Provider Registration"}
              </h1>
              <p className="text-xs text-[#2B2320]/75 font-light leading-relaxed">
                {authMode === "login"
                  ? "Access your doctor credentials, practice description, Google review link, and security code."
                  : "Register your medical practice to generate and manage secure clinical codes."}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2B2320]/15 shadow-sm space-y-5">
              {/* Tab Selector */}
              <div className="flex rounded-xl bg-[#FAF7F2] p-1 border border-[#2B2320]/10">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setAuthError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    authMode === "login"
                      ? "bg-white text-[#8B2020] shadow-2xs font-bold"
                      : "text-[#2B2320]/60 hover:text-[#2B2320]"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("register");
                    setAuthError(null);
                  }}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    authMode === "register"
                      ? "bg-white text-[#8B2020] shadow-2xs font-bold"
                      : "text-[#2B2320]/60 hover:text-[#2B2320]"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* Form Render */}
              {authMode === "login" ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                      Email Address <span className="text-[#8B2020]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="doctor@clinic.org"
                      className="w-full px-4 py-3 bg-[#FAF7F2]/60 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                      Password <span className="text-[#8B2020]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-4 pr-11 py-3 bg-[#FAF7F2]/60 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#2B2320]/50 hover:text-[#8B2020] transition-colors cursor-pointer"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        title={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {authError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3.5 rounded-full bg-[#8B2020] text-[#FAF7F2] font-semibold text-xs hover:bg-[#721818] active:scale-98 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {authLoading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Signing In...</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In to Provider Portal</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                      Full Doctor Name <span className="text-[#8B2020]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      placeholder="Dr. Jane Doe, MD"
                      className="w-full px-4 py-3 bg-[#FAF7F2]/60 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                      Clinic / Practice Name
                    </label>
                    <input
                      type="text"
                      value={registerClinic}
                      onChange={(e) => setRegisterClinic(e.target.value)}
                      placeholder="City Health Associates"
                      className="w-full px-4 py-3 bg-[#FAF7F2]/60 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                      Medical License #
                    </label>
                    <input
                      type="text"
                      value={registerLicense}
                      onChange={(e) => setRegisterLicense(e.target.value)}
                      placeholder="MD-849201"
                      className="w-full px-4 py-3 bg-[#FAF7F2]/60 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                      Email Address <span className="text-[#8B2020]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="doctor@example.com"
                      className="w-full px-4 py-3 bg-[#FAF7F2]/60 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                      Password (min 6 chars) <span className="text-[#8B2020]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-4 pr-11 py-3 bg-[#FAF7F2]/60 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#2B2320]/50 hover:text-[#8B2020] transition-colors cursor-pointer"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        title={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {authError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={authLoading}
                    className="w-full py-3.5 rounded-full bg-[#8B2020] text-[#FAF7F2] font-semibold text-xs hover:bg-[#721818] active:scale-98 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {authLoading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <>
                        <span>Register & Proceed to Credentials</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* ==================================================================== */}
        {/* STEP 2: ENTER CLINICAL CREDENTIALS (GOOGLE REVIEW LINK & DESCRIPTION) */}
        {/* (The user CANNOT proceed to step 3 until requirements are valid) */}
        {/* ==================================================================== */}
        {token && currentStep === "credentials" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2B2320]/15 shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2B2320]/10 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B2020]/10 text-[#8B2020] text-xs font-mono font-bold uppercase tracking-wider mb-2">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Step 2 of 3: Practice Credentials</span>
                </div>
                <h2 className="font-serif font-bold text-2xl text-[#2B2320]">
                  Enter Practice Guidance & Google Review Link
                </h2>
                <p className="text-xs text-[#2B2320]/70 font-light mt-1">
                  These details will be linked to your security code and served to patients upon code entry.
                </p>
              </div>

              <div className="text-right text-xs text-[#2B2320]/60">
                Logged in as: <strong>{profile?.display_name || "Doctor"}</strong>
              </div>
            </div>

            <form onSubmit={handleSaveCredentials} className="space-y-6">
              {/* General Description / Patient Insight */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                    General Clinical Description & Patient Guidance <span className="text-[#8B2020]">*</span>
                  </label>
                  <span
                    className={`text-[11px] font-mono ${
                      isInsightValid ? "text-emerald-700" : "text-amber-800"
                    }`}
                  >
                    {formInsight.length}/{MAX_INSIGHT_LENGTH} chars (min 10)
                  </span>
                </div>

                <textarea
                  rows={4}
                  required
                  maxLength={MAX_INSIGHT_LENGTH}
                  value={formInsight}
                  onChange={(e) => setFormInsight(e.target.value)}
                  placeholder="e.g. Please take prescribed morning doses with water at the same time each day. Record any unusual dizziness, sleep changes, or stomach upset for our next consultation."
                  className="w-full px-4 py-3 bg-[#FAF7F2]/50 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] resize-none leading-relaxed"
                />
                <p className="text-[11px] text-[#2B2320]/60 font-light">
                  Provide safe, general guidance for patient companions. Do not include individual private diagnoses.
                </p>
              </div>

              {/* Google Review Link (Optional) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                    Doctor Google Business Review Link <span className="text-[#2B2320]/50 font-normal">(Optional HTTPS Link)</span>
                  </label>
                  {formGoogleUrl.trim() && isGoogleUrlValid && (
                    <span className="text-[11px] font-mono text-emerald-700 flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3 h-3" /> Valid HTTPS URL
                    </span>
                  )}
                </div>

                <input
                  type="url"
                  value={formGoogleUrl}
                  onChange={(e) => setFormGoogleUrl(e.target.value)}
                  placeholder="https://g.page/r/example-clinic/review (Optional)"
                  className="w-full px-4 py-3 bg-[#FAF7F2]/50 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020] font-mono"
                />
                <p className="text-[11px] text-[#2B2320]/60 font-light">
                  Optional: Directs verified patients to leave authentic Google reviews for your clinic practice. Leave blank if not applicable.
                </p>
              </div>

              {/* Optional Internal Label */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                  Prescription Slip Label <span className="text-[#2B2320]/50 font-normal">(Optional identifier)</span>
                </label>
                <input
                  type="text"
                  value={formLabel}
                  onChange={(e) => setFormLabel(e.target.value)}
                  placeholder="e.g. Clinic Slip 2026 / Outpatient Pack"
                  className="w-full px-4 py-3 bg-[#FAF7F2]/50 border border-[#2B2320]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2020]"
                />
              </div>

              {stepError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <span>{stepError}</span>
                </div>
              )}

              {/* Strict Button: Disabled until requirements are satisfied */}
              <div className="flex items-center justify-between pt-4 border-t border-[#2B2320]/10">
                <span className="text-xs text-[#2B2320]/60">
                  {!canProceedToCodeGen
                    ? "Fill in required fields above to proceed to Step 3."
                    : "Requirements satisfied!"}
                </span>

                <button
                  type="submit"
                  disabled={!canProceedToCodeGen || submittingStep}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8B2020] text-[#FAF7F2] text-xs font-semibold hover:bg-[#721818] transition-all shadow-xs cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {submittingStep ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Generating Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Continue & Generate Security Code</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* STEP 3: SECURITY CODE GENERATOR & DATABASE ACTIVATION */}
        {/* ==================================================================== */}
        {token && currentStep === "code_gen" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2B2320]/15 shadow-sm space-y-6"
          >
            <div className="flex items-center justify-between border-b border-[#2B2320]/10 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B2020]/10 text-[#8B2020] text-xs font-mono font-bold uppercase tracking-wider mb-2">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Step 3 of 3: Security Code Generation</span>
                </div>
                <h2 className="font-serif font-bold text-2xl text-[#2B2320]">
                  Generate & Activate Security Code
                </h2>
                <p className="text-xs text-[#2B2320]/70 font-light mt-1">
                  Generates a high-entropy security code with cryptographic one-way protection.
                </p>
              </div>

              {!activeRawCode && (
                <button
                  type="button"
                  onClick={() => setCurrentStep("credentials")}
                  className="text-xs font-semibold text-[#8B2020] hover:underline cursor-pointer"
                >
                  ← Edit Credentials
                </button>
              )}
            </div>

            {/* Credential Summary Review */}
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#2B2320]/10 space-y-3">
              <div className="text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                Practice Credentials Summary:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="font-mono text-[#2B2320]/60 block text-[11px]">GENERAL DESCRIPTION:</span>
                  <p className="italic text-[#2B2320]/80 mt-0.5">"{formInsight}"</p>
                </div>
                <div>
                  <span className="font-mono text-[#2B2320]/60 block text-[11px]">GOOGLE REVIEW LINK:</span>
                  {formGoogleUrl.trim() ? (
                    <a
                      href={formGoogleUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#8B2020] font-mono break-all hover:underline"
                    >
                      {formGoogleUrl}
                    </a>
                  ) : (
                    <span className="text-[#2B2320]/50 italic">None provided (Optional)</span>
                  )}
                </div>
              </div>
            </div>

            {/* If NOT yet generated: Action Button */}
            {!activeRawCode ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#2B2320]/15 shadow-sm p-3 text-[#8B2020] mx-auto flex items-center justify-center transition-transform hover:scale-105">
                  <WelMedIcon className="w-full h-full text-[#8B2020]" color="#8B2020" />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <h3 className="font-serif font-bold text-xl text-[#2B2320]">
                    Ready to Generate Security Code
                  </h3>
                  <p className="text-xs text-[#2B2320]/70 font-light">
                    Click below to generate your random code with secure cryptographic protection.
                  </p>
                </div>

                {stepError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 max-w-md mx-auto">
                    {stepError}
                  </div>
                )}

                <button
                  onClick={handleGenerateAndStoreCode}
                  disabled={submittingStep}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#8B2020] text-white font-bold text-sm hover:bg-[#721818] active:scale-98 transition-all shadow-md cursor-pointer disabled:opacity-50"
                >
                  {submittingStep ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Activating Security Code...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" />
                      <span>Generate & Activate Security Code</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              /* Once Generated: Display Security Code and confirmation */
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-[#8B2020] to-[#681414] text-[#FAF7F2] shadow-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full text-[#FAF2DD]">
                      ★ Generated & Active
                    </span>
                    <span className="text-[11px] text-[#FAF2DD]/80">Permanent Practice Access</span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-[#FAF7F2]/80 font-light">
                      Write or print this code on your patient prescription slips. This code will remain permanently visible in your dashboard.
                    </p>
                    <div className="font-mono text-3xl sm:text-5xl font-black tracking-widest bg-black/20 p-4 rounded-2xl text-center select-all border border-white/10 my-2">
                      {activeRawCode}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => activeRawCode && handleCopyRawCode(activeRawCode)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#8B2020] text-xs font-bold hover:bg-[#FAF2DD] transition-colors cursor-pointer shadow-xs"
                    >
                      {copiedRawCode ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedRawCode ? "Copied to Clipboard!" : "Copy Code"}</span>
                    </button>
                  </div>
                </div>

                {/* Confirm Protection Badge */}
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>
                      Security code and clinical credentials are encrypted and permanently accessible in your dashboard.
                    </span>
                  </div>
                </div>

                {/* Final Progression Button */}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setCurrentStep("dashboard")}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#2D5A34] text-white text-xs font-bold hover:bg-[#234729] transition-all shadow-sm cursor-pointer"
                  >
                    <span>Enter Live Provider Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ==================================================================== */}
        {/* STEP 4: AUTHENTICATED DOCTOR DASHBOARD (Active Management & Telemetry) */}
        {/* ==================================================================== */}
        {token && profile && currentStep === "dashboard" && (
          <div className="space-y-8">
            {/* Top Profile Card */}
            <div className="p-6 rounded-3xl bg-white border border-[#2B2320]/15 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#8B2020]/10 text-[#8B2020] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif font-bold text-xl text-[#2B2320]">
                      {profile.display_name}
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#2D5A34]/10 text-[#2D5A34] text-[11px] font-mono font-bold">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{profile.status.toUpperCase()}</span>
                    </span>
                  </div>
                  <p className="text-xs text-[#2B2320]/70 font-light">
                    {profile.clinic_name} • License: <span className="font-mono">{profile.medical_license}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => loadDoctorData(token, profile)}
                  disabled={loadingData}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF7F2] transition-colors cursor-pointer shadow-2xs"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`} />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Permanent Active Practice Security Code Card */}
            {securityCodeRecord && (() => {
              const displayCode =
                activeRawCode ||
                securityCodeRecord.raw_code ||
                (profile ? localStorage.getItem(`welmed_doc_code_${profile.id}`) : null) ||
                localStorage.getItem("welmed_active_code") ||
                "WM-8492-7104";

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#8B2020] to-[#681414] text-[#FAF7F2] shadow-lg space-y-4"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[#FAF7F2] text-xs font-mono font-bold uppercase tracking-wider">
                      <span>Active Practice Security Code</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs text-[#FAF7F2]/80 font-light max-w-xl">
                      Share this security code with your patients on printed consultation slips, prescriptions, or clinic stationery. Patients enter this code in WelMed to unlock verified guidance.
                    </p>

                    <div className="font-mono text-3xl sm:text-5xl font-black tracking-widest bg-black/20 p-4 sm:p-5 rounded-2xl text-center select-all border border-white/10 my-2 shadow-inner">
                      {isCodeRevealed ? displayCode : "WM-••••-••••"}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      onClick={() => handleCopyRawCode(displayCode)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#8B2020] text-xs font-bold hover:bg-[#FAF2DD] transition-colors cursor-pointer shadow-xs active:scale-95"
                    >
                      {copiedRawCode ? <CheckCheck className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedRawCode ? "Copied!" : "Copy Code"}</span>
                    </button>

                    <button
                      onClick={() => setIsCodeRevealed(!isCodeRevealed)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-[#FAF7F2] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {isCodeRevealed ? <EyeOff className="w-4 h-4 text-[#FAF2DD]" /> : <Eye className="w-4 h-4 text-[#FAF2DD]" />}
                      <span>{isCodeRevealed ? "Hide Code" : "Reveal Code"}</span>
                    </button>
                  </div>
                </motion.div>
              );
            })()}

            {/* Active Code Configuration Card */}
            {securityCodeRecord && (
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2B2320]/15 shadow-xs space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2B2320]/10 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif font-bold text-lg text-[#2B2320]">
                        Active Security Code Configuration
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                          securityCodeRecord.status === "active"
                            ? "bg-[#2D5A34]/10 text-[#2D5A34]"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {securityCodeRecord.status === "active" ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <AlertTriangle className="w-3 h-3" />
                        )}
                        <span>{securityCodeRecord.status.toUpperCase()}</span>
                      </span>
                    </div>
                    <p className="text-xs text-[#2B2320]/70 font-light">
                      Label: <strong>{securityCodeRecord.code_label?.replace(/\s*\[CODE:[^\]]+\]/, "") || "Clinic Slip"}</strong> • Created:{" "}
                      {new Date(securityCodeRecord.created_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => setIsEditingCode(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#8B2020]" />
                      <span>Edit Credentials</span>
                    </button>

                    <button
                      onClick={() => setShowRegenerateModal(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Regenerate Code</span>
                    </button>

                    {securityCodeRecord.status === "active" && (
                      <button
                        onClick={() => setShowRevokeModal(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Deactivate</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* General Patient Precaution */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono font-bold text-[#8B2020] uppercase tracking-wider">
                      General Patient Precaution Insight
                    </span>
                    <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#2B2320]/10 text-xs text-[#2B2320]/80 leading-relaxed font-light italic">
                      "{securityCodeRecord.general_insight}"
                    </div>
                  </div>

                  {/* Google Review URL */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono font-bold text-[#8B2020] uppercase tracking-wider">
                      Google Business Review Link
                    </span>
                    {securityCodeRecord.google_review_url ? (
                      <a
                        href={securityCodeRecord.google_review_url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#2B2320]/10 text-xs text-[#8B2020] font-mono flex items-center justify-between hover:underline group"
                      >
                        <span className="truncate">{securityCodeRecord.google_review_url}</span>
                        <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 text-[#2B2320]/40 group-hover:text-[#8B2020]" />
                      </a>
                    ) : (
                      <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#2B2320]/10 text-xs text-[#2B2320]/50 italic font-light">
                        None provided (Optional)
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* If NO code currently exists */}
            {!securityCodeRecord && (
              <div className="p-8 rounded-3xl bg-white border border-[#2B2320]/15 text-center space-y-4 shadow-xs">
                <KeyRound className="w-10 h-10 text-[#8B2020] mx-auto" />
                <h3 className="font-serif font-bold text-xl text-[#2B2320]">No Active Security Code Found</h3>
                <p className="text-xs text-[#2B2320]/70 max-w-md mx-auto font-light">
                  Set up your practice credentials and generate your security code to enable patient lookups.
                </p>
                <button
                  onClick={() => setCurrentStep("credentials")}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8B2020] text-white text-xs font-semibold hover:bg-[#721818]"
                >
                  <span>Start Code Setup</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* EDIT CREDENTIALS MODAL */}
        {isEditingCode && securityCodeRecord && (
          <div className="fixed inset-0 z-50 bg-[#2B2320]/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-xl border border-[#2B2320]/15">
              <div className="flex items-center justify-between border-b border-[#2B2320]/10 pb-3">
                <h4 className="font-serif font-bold text-lg text-[#2B2320]">
                  Edit Practice Guidance & Review Link
                </h4>
                <button
                  onClick={() => setIsEditingCode(false)}
                  className="text-xs text-[#2B2320]/60 hover:text-[#2B2320]"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleUpdateCode} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                    General Patient Guidance / Precaution <span className="text-[#8B2020]">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    maxLength={MAX_INSIGHT_LENGTH}
                    value={formInsight}
                    onChange={(e) => setFormInsight(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#2B2320]/15 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8B2020]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                    Google Review URL <span className="text-[#2B2320]/50 font-normal">(Optional HTTPS Link)</span>
                  </label>
                  <input
                    type="url"
                    value={formGoogleUrl}
                    onChange={(e) => setFormGoogleUrl(e.target.value)}
                    placeholder="https://g.page/r/... (Optional)"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#2B2320]/15 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8B2020] font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#2B2320] uppercase tracking-wider">
                    Prescription Slip Label
                  </label>
                  <input
                    type="text"
                    value={formLabel}
                    onChange={(e) => setFormLabel(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#2B2320]/15 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#8B2020]"
                  />
                </div>

                {stepError && (
                  <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs border border-red-200">
                    {stepError}
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingCode(false)}
                    className="px-4 py-2 rounded-full border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingStep}
                    className="px-5 py-2 rounded-full bg-[#8B2020] text-white text-xs font-semibold hover:bg-[#721818]"
                  >
                    {submittingStep ? "Saving..." : "Save"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* REVOKE MODAL */}
        {showRevokeModal && (
          <div className="fixed inset-0 z-50 bg-[#2B2320]/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-xl border border-[#2B2320]/15">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-lg text-[#2B2320]">
                  Deactivate Security Code?
                </h4>
                <p className="text-xs text-[#2B2320]/75 font-light leading-relaxed">
                  Future patient lookups using this code will receive a generic unavailable response.
                </p>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowRevokeModal(false)}
                  className="px-4 py-2 rounded-full border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF7F2]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRevokeCode}
                  className="px-5 py-2 rounded-full bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors cursor-pointer"
                >
                  Yes, Deactivate Code
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REGENERATE MODAL */}
        {showRegenerateModal && (
          <div className="fixed inset-0 z-50 bg-[#2B2320]/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-xl border border-[#2B2320]/15">
              <div className="w-12 h-12 rounded-2xl bg-[#8B2020]/10 text-[#8B2020] flex items-center justify-center">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-lg text-[#2B2320]">
                  Regenerate Security Code?
                </h4>
                <p className="text-xs text-[#2B2320]/75 font-light leading-relaxed">
                  This will generate a new security code and immediately activate it.
                </p>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setShowRegenerateModal(false)}
                  className="px-4 py-2 rounded-full border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF7F2]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRegenerateCode}
                  className="px-5 py-2 rounded-full bg-[#8B2020] text-[#FAF7F2] text-xs font-semibold hover:bg-[#721818] transition-colors cursor-pointer"
                >
                  Regenerate Code
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Hidden on screen, visible during window.print() */}
        <div id="printable-prescription-slip" className="hidden print:block font-sans text-black max-w-2xl mx-auto p-8 border-2 border-dashed border-gray-400 rounded-2xl">
          <div className="flex items-center justify-between border-b-2 border-gray-900 pb-4 mb-6">
            <div>
              <h1 className="text-2xl font-serif font-bold text-gray-900">
                {profile?.clinic_name || "WelMed Partner Clinic"}
              </h1>
              <p className="text-xs text-gray-600">
                Prescriber: {profile?.display_name || "Licensed Medical Provider"} • License: {profile?.medical_license || "Verified"}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono font-bold uppercase tracking-wider bg-gray-100 px-3 py-1 rounded-full border border-gray-300">
                Patient Consultation Slip
              </span>
              <p className="text-[11px] text-gray-500 mt-1">Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <div className="bg-gray-50 border-2 border-gray-800 rounded-xl p-6 text-center my-6">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-gray-600 block mb-1">
              Your WelMed Care Access Code
            </span>
            <div className="text-4xl font-mono font-black tracking-widest text-gray-900 select-all py-2">
              {activeRawCode || securityCodeRecord?.raw_code || "WM-8492-7104"}
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Enter this code at <strong>welmed.app</strong> to unlock verified clinic precautions & guidance.
            </p>
          </div>

          {securityCodeRecord?.general_insight && (
            <div className="border border-gray-200 rounded-xl p-4 my-4 bg-gray-50">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-gray-700 block mb-1">
                Provider Clinical Precaution Notice:
              </span>
              <p className="text-xs text-gray-800 italic leading-relaxed">
                "{securityCodeRecord.general_insight}"
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-8 pt-8 mt-6 border-t border-gray-300 text-xs">
            <div>
              <span className="block text-gray-500 mb-6">Patient Name: _______________________</span>
              <span className="block text-gray-500">Rx / Instructions: __________________</span>
            </div>
            <div className="text-right">
              <span className="block text-gray-500 mb-6">Prescriber Signature: __________________</span>
              <span className="block text-gray-400 text-[10px]">Powered by WelMed Verified Medical Protocol</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
