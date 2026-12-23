import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Smartphone,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  ExternalLink,
  Star,
  AlertCircle,
  CheckCircle2,
  Lock,
  Sparkles,
  Stethoscope,
  Building2,
  RefreshCw,
  QrCode,
  Info,
} from "lucide-react";
import { api, LookupResult, LookupSuccessResponse } from "../lib/api";

interface PatientAppSimulatorProps {
  initialCode?: string;
  onNavigateDoctorPortal?: () => void;
}

export const PatientAppSimulator: React.FC<PatientAppSimulatorProps> = ({
  initialCode = "ABCD-1234",
  onNavigateDoctorPortal,
}) => {
  const [inputCode, setInputCode] = useState<string>(initialCode);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<LookupResult | null>(null);
  const [lookupPerformed, setLookupPerformed] = useState<boolean>(false);

  const handleLookup = async (codeToUse?: string) => {
    const code = (codeToUse || inputCode).trim();
    if (!code) return;

    setLoading(true);
    setResult(null);
    setLookupPerformed(true);

    // Simulate mobile network latency for realism
    await new Promise((r) => setTimeout(r, 450));

    const res = await api.lookupSecurityCode(code);
    setResult(res);
    setLoading(false);
  };

  const handleQuickFill = (code: string) => {
    setInputCode(code);
    handleLookup(code);
  };

  const isSuccess = result && !("error" in result);
  const successData = isSuccess ? (result as LookupSuccessResponse) : null;
  const isError = result && "error" in result;

  return (
    <div className="min-h-screen bg-transparent text-[#2B2320] font-sans antialiased py-8 px-4 sm:px-6 selection:bg-[#8B2020]/20 selection:text-[#8B2020]">
      {/* Top Banner explaining Mobile App Boundary */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#2B2320]/10 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2D5A34]/10 text-[#2D5A34] flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif font-bold text-sm text-[#2B2320]">
                Patient Mobile App Experience (Section 7)
              </div>
              <p className="text-xs text-[#2B2320]/70 font-light">
                No user sign-up, no personal data entry, and zero cloud tracking. The app calls a protected verification endpoint to retrieve general precautions and clinic review links.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto">
            {onNavigateDoctorPortal && (
              <button
                onClick={onNavigateDoctorPortal}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:border-[#8B2020]/40 hover:text-[#8B2020] transition-colors cursor-pointer"
              >
                <Stethoscope className="w-3.5 h-3.5 text-[#8B2020]" />
                <span>Doctor Portal</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Realistic Mobile Phone Device Frame */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[360px] rounded-[44px] bg-[#2B2320] p-3.5 shadow-2xl border-4 border-[#2B2320]/20 relative">
            {/* Speaker notch / Dynamic island */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#1A1513] rounded-full z-20 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-[#2B2320] mr-2" />
              <div className="w-2 h-2 rounded-full bg-[#2D5A34]/50" />
            </div>

            {/* Inner Phone Screen */}
            <div className="bg-[#FAF7F2] rounded-[36px] overflow-hidden min-h-[640px] flex flex-col justify-between border border-[#2B2320]/10 text-[#2B2320] relative">
              {/* Phone Status Bar */}
              <div className="pt-7 px-6 pb-2 flex items-center justify-between text-[11px] font-mono font-bold text-[#2B2320]/60">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#2D5A34]" />
                  <span>5G</span>
                </div>
              </div>

              {/* Phone App Content */}
              <div className="p-5 space-y-5 flex-1 flex flex-col justify-center">
                {/* App Brand Header in Patient App */}
                <div className="text-center space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B2020]/10 text-[#8B2020] text-[10px] font-mono font-bold uppercase tracking-wider">
                    <KeyRound className="w-3 h-3" />
                    <span>Clinical Link Setup</span>
                  </div>
                  <h3 className="font-serif text-xl font-black text-[#2B2320] tracking-tight">
                    Enter Provider Code
                  </h3>
                  <p className="text-[11px] text-[#2B2320]/70 font-light leading-relaxed">
                    Enter the code from your doctor's prescription slip or visiting card.
                  </p>
                </div>

                {/* Code Entry Input Box */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleLookup();
                  }}
                  className="space-y-3"
                >
                  <div className="relative">
                    <input
                      type="text"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                      placeholder="e.g. ABCD-1234 or WM-..."
                      className="w-full text-center py-3.5 px-4 font-mono font-bold text-lg bg-white border-2 border-[#2B2320]/15 rounded-2xl placeholder:font-sans placeholder:font-normal placeholder:text-xs placeholder:text-[#2B2320]/40 focus:outline-none focus:border-[#8B2020] focus:ring-2 focus:ring-[#8B2020]/20 transition-all uppercase tracking-wider shadow-2xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !inputCode.trim()}
                    className="w-full py-3.5 rounded-2xl bg-[#8B2020] text-[#FAF7F2] font-semibold text-xs hover:bg-[#721818] active:scale-98 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Verifying Security Code...</span>
                      </>
                    ) : (
                      <>
                        <span>Connect & Retrieve Insight</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>

                {/* Lookup Result Box inside Phone */}
                <AnimatePresence mode="wait">
                  {lookupPerformed && !loading && (
                    <motion.div
                      key={isSuccess ? "success" : "error"}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-3 pt-1"
                    >
                      {/* Success State */}
                      {isSuccess && successData && (
                        <div className="p-4 rounded-2xl bg-white border border-[#2D5A34]/25 shadow-xs space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2D5A34]">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Verified Doctor Link</span>
                            </div>
                            <span className="text-[9px] font-mono bg-[#2D5A34]/10 text-[#2D5A34] px-2 py-0.5 rounded-full font-bold">
                              ACTIVE
                            </span>
                          </div>

                          {successData.displayName && (
                            <div className="border-b border-[#2B2320]/10 pb-2">
                              <div className="font-serif font-bold text-xs text-[#2B2320] flex items-center gap-1.5">
                                <Stethoscope className="w-3.5 h-3.5 text-[#8B2020]" />
                                <span>{successData.displayName}</span>
                              </div>
                              {successData.clinicName && (
                                <div className="text-[10px] text-[#2B2320]/60 font-light pl-5">
                                  {successData.clinicName}
                                </div>
                              )}
                            </div>
                          )}

                          <div className="space-y-1">
                            <div className="text-[10px] font-bold text-[#8B2020] uppercase tracking-wider">
                              General Patient Care Advice:
                            </div>
                            <p className="text-[11px] text-[#2B2320]/80 leading-relaxed italic bg-[#FAF7F2] p-2.5 rounded-xl border border-[#2B2320]/5 font-light">
                              "{successData.generalInsight}"
                            </p>
                          </div>

                          {successData.googleReviewUrl && (
                            <a
                              href={successData.googleReviewUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF2DD] border border-[#8B2020]/20 text-[#8B2020] text-[11px] font-semibold hover:bg-[#FAF2DD]/80 transition-colors cursor-pointer"
                            >
                              <Star className="w-3 h-3 fill-[#8B2020] text-[#8B2020]" />
                              <span>Leave Doctor a Google Review</span>
                              <ExternalLink className="w-3 h-3 ml-0.5" />
                            </a>
                          )}
                        </div>
                      )}

                      {/* Generic Unavailable Failure (Section 7 & 12) */}
                      {isError && (
                        <div className="p-4 rounded-2xl bg-white border border-[#8B2020]/30 shadow-xs space-y-2 text-center">
                          <div className="w-8 h-8 rounded-full bg-[#8B2020]/10 text-[#8B2020] mx-auto flex items-center justify-center">
                            <AlertCircle className="w-4 h-4" />
                          </div>
                          <div className="font-semibold text-xs text-[#8B2020]">
                            {(result as any).error || "This security code is unavailable."}
                          </div>
                          <p className="text-[10px] text-[#2B2320]/60 font-light leading-relaxed">
                            Please check with your healthcare provider for an active prescription or clinic code.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Privacy Badge */}
                <div className="text-center pt-2">
                  <div className="inline-flex items-center gap-1 text-[10px] text-[#2B2320]/50 font-light">
                    <Lock className="w-3 h-3 text-[#2D5A34]" />
                    <span>Zero health logs sent to cloud. 100% on-device.</span>
                  </div>
                </div>
              </div>

              {/* Phone Home Bar */}
              <div className="p-3 flex justify-center">
                <div className="w-32 h-1 bg-[#2B2320]/20 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Test Harness & Protocol Details */}
        <div className="lg:col-span-5 space-y-5">
          {/* Quick-Test Preset Codes Card */}
          <div className="p-6 rounded-3xl bg-white border border-[#2B2320]/15 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#8B2020] uppercase tracking-wider">
                Quick Test Codes
              </span>
              <span className="text-[10px] text-[#2B2320]/50 font-light">Click to test</span>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleQuickFill("ABCD-1234")}
                className="w-full text-left p-3 rounded-2xl bg-[#FAF7F2] border border-[#2B2320]/10 hover:border-[#8B2020] hover:bg-[#FAF2DD]/40 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <div className="font-mono font-bold text-xs text-[#2B2320] group-hover:text-[#8B2020]">
                    ABCD-1234
                  </div>
                  <div className="text-[11px] text-[#2B2320]/60 font-light">
                    Dr. Sarah Mitchell (Active • Hudson Valley Family Med)
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#2D5A34] bg-[#2D5A34]/10 px-2 py-0.5 rounded-full font-bold">
                  VALID
                </span>
              </button>

              <button
                onClick={() => handleQuickFill("WM-8492-7K2A")}
                className="w-full text-left p-3 rounded-2xl bg-[#FAF7F2] border border-[#2B2320]/10 hover:border-[#8B2020] hover:bg-[#FAF2DD]/40 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <div className="font-mono font-bold text-xs text-[#2B2320] group-hover:text-[#8B2020]">
                    WM-8492-7K2A
                  </div>
                  <div className="text-[11px] text-[#2B2320]/60 font-light">
                    Dr. James Chen (Active • Metro Cardiology)
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#2D5A34] bg-[#2D5A34]/10 px-2 py-0.5 rounded-full font-bold">
                  VALID
                </span>
              </button>

              <button
                onClick={() => handleQuickFill("INVALID-9999")}
                className="w-full text-left p-3 rounded-2xl bg-[#FAF7F2] border border-[#2B2320]/10 hover:border-[#8B2020] hover:bg-[#8B2020]/5 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <div className="font-mono font-bold text-xs text-[#2B2320] group-hover:text-[#8B2020]">
                    INVALID-9999
                  </div>
                  <div className="text-[11px] text-[#2B2320]/60 font-light">
                    Non-existent / mistyped code (Generic unavailable response)
                  </div>
                </div>
                <span className="text-[10px] font-mono text-[#8B2020] bg-[#8B2020]/10 px-2 py-0.5 rounded-full font-bold">
                  TEST 404
                </span>
              </button>
            </div>
          </div>

          {/* Security & System Boundary Explanation */}
          <div className="p-6 rounded-3xl bg-white border border-[#2B2320]/15 shadow-xs space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2B2320] uppercase tracking-wider">
              <Info className="w-4 h-4 text-[#8B2020]" />
              <span>Specification Highlights (Section 7 & 15)</span>
            </div>

            <ul className="space-y-2 text-xs text-[#2B2320]/75 font-light leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#8B2020] font-bold">•</span>
                <span>
                  <strong>Zero data exposure:</strong> The mobile app never accesses internal system tables or user directories directly.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8B2020] font-bold">•</span>
                <span>
                  <strong>Server-side digest:</strong> Lookups compute HMAC-SHA256 digests on the server using a secret pepper.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8B2020] font-bold">•</span>
                <span>
                  <strong>Generic failure:</strong> Unavailable, revoked, or expired codes all return identical <code className="bg-[#FAF7F2] px-1 py-0.5 rounded text-[11px]">"This security code is unavailable."</code> to prevent code enumeration attacks.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8B2020] font-bold">•</span>
                <span>
                  <strong>Audit without raw codes:</strong> Lookup events log success/failure counts without logging the patient's raw code.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
