import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Download,
  ArrowLeft,
  Smartphone,
  CheckCircle2,
  Copy,
  Check,
  QrCode,
  ExternalLink,
  Link2,
  FolderDown,
  Settings,
  ShieldCheck,
  Info,
  Clock,
  BellRing,
  Sparkles,
  FileText,
  WifiOff,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";
import { WelMedIcon } from "../components/WelMedIcon";
import { DriveLinkModal } from "../components/DriveLinkModal";
import {
  getActiveDownloadLink,
  isDownloadLinkConfigured,
  migrateToDownloadLink,
  formatDownloadLink,
  setCustomDownloadLink,
} from "../config/downloadConfig";

interface DownloadPageProps {
  onNavigateHome: () => void;
  onNavigateProviderPortal?: () => void;
  onNavigatePatientApp?: () => void;
}

export const DownloadPage: React.FC<DownloadPageProps> = ({
  onNavigateHome,
}) => {
  const [downloadLink, setDownloadLink] = useState<string>(() => getActiveDownloadLink());
  const [copiedLink, setCopiedLink] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showDriveModal, setShowDriveModal] = useState(false);
  const [inlineInput, setInlineInput] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync state whenever link changes in window or localStorage
  useEffect(() => {
    const handleLinkChange = () => {
      const active = getActiveDownloadLink();
      setDownloadLink(active);
    };

    window.addEventListener("welmed_download_link_changed", handleLinkChange);
    window.addEventListener("storage", handleLinkChange);
    return () => {
      window.removeEventListener("welmed_download_link_changed", handleLinkChange);
      window.removeEventListener("storage", handleLinkChange);
    };
  }, []);

  const isConfigured = isDownloadLinkConfigured(downloadLink);

  const handleDownloadClick = () => {
    if (!isConfigured) {
      setShowDriveModal(true);
      return;
    }
    migrateToDownloadLink(downloadLink);
  };

  const handleCopyLink = () => {
    if (!isConfigured) {
      setShowDriveModal(true);
      return;
    }
    const finalUrl = formatDownloadLink(downloadLink);
    navigator.clipboard.writeText(finalUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  };

  const handleInlineSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineInput.trim()) return;
    const formatted = formatDownloadLink(inlineInput);
    setCustomDownloadLink(formatted);
    setDownloadLink(formatted);
    setInlineInput("");
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const sideloadSteps = [
    {
      step: 1,
      title: "Tap 'Download via Google Drive'",
      shortLabel: "Open Drive Link",
      desc: "Tap the download button above. You will be migrated directly to the official Google Drive package link.",
      icon: ExternalLink,
      tip: "If prompted by Google Drive, tap 'Download' or 'Download anyway'.",
    },
    {
      step: 2,
      title: "Save the installer file to your device",
      shortLabel: "Save Package",
      desc: "Your Android browser will save the application package to your device's Downloads directory.",
      icon: FolderDown,
      tip: "Check your notification panel or Android Files app → Downloads.",
    },
    {
      step: 3,
      title: 'Allow "Install from Unknown Sources" if prompted',
      shortLabel: "Security Permission",
      desc: "Android displays a standard one-time security prompt for apps installed outside the Play Store. Simply tap Settings and switch on 'Allow from this source'.",
      icon: Settings,
      tip: "WelMed is 100% private, free, and contains zero trackers or cloud telemetry.",
    },
    {
      step: 4,
      title: "Tap Install & Launch WelMed",
      shortLabel: "Install & Use",
      desc: "Tap 'Install'. In seconds, WelMed is ready. Launch the app to track your medicines completely offline.",
      icon: Smartphone,
      tip: "All medical data stays private and encrypted on your physical device.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FBFBE2] text-[#2B2320] font-sans antialiased selection:bg-[#922B20]/20 selection:text-[#922B20]">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-[#FBFBE2]/92 backdrop-blur-md border-b border-[#2B2320]/10 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-6">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF2DD] hover:text-[#922B20] transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
            <div onClick={onNavigateHome} className="cursor-pointer hidden sm:block">
              <BrandLogo size="sm" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDriveModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#922B20]/30 text-xs font-semibold text-[#922B20] hover:bg-[#FAF2DD] transition-all cursor-pointer shadow-2xs"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>{isConfigured ? "Edit Drive Link" : "Paste Drive Link"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-6 md:px-12 py-10 sm:py-16 space-y-12">
        {/* Drive Link Status Banner / Direct Placement Field */}
        <div className="bg-[#FAF2DD] rounded-2xl p-5 border border-[#922B20]/25 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-xl bg-[#922B20] text-white flex items-center justify-center font-bold text-xs shrink-0">
                <Link2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-[#2B2320]">
                  Google Drive Download Destination
                </h3>
                <p className="text-[11px] text-[#2B2320]/70">
                  {isConfigured
                    ? "Active link embedded. Anyone who clicks Download is migrated to this URL."
                    : "Paste your Google Drive link here to connect the download buttons across the entire website."}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowDriveModal(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#922B20] hover:bg-[#FAF2DD] transition-all cursor-pointer self-start sm:self-auto shrink-0"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{isConfigured ? "Change Link" : "Open Link Editor"}</span>
            </button>
          </div>

          {/* Quick Paste Field */}
          <form onSubmit={handleInlineSave} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
            <div className="relative flex-1">
              <input
                type="url"
                value={inlineInput}
                onChange={(e) => setInlineInput(e.target.value)}
                placeholder={isConfigured ? downloadLink : "Paste your Google Drive URL here (e.g. https://drive.google.com/...)"}
                className="w-full px-3.5 py-2 rounded-xl border border-[#2B2320]/20 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-[#922B20]/40 bg-white"
              />
            </div>
            <button
              type="submit"
              disabled={!inlineInput.trim()}
              className="px-4 py-2 rounded-xl bg-[#922B20] text-white text-xs font-bold hover:bg-[#782218] transition-colors disabled:opacity-40 cursor-pointer shrink-0"
            >
              Update Link
            </button>
          </form>

          {saveSuccess && (
            <div className="text-xs text-emerald-800 font-medium flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Google Drive link updated successfully!</span>
            </div>
          )}

          {isConfigured && !saveSuccess && (
            <div className="text-[11px] font-mono text-[#2B2320]/75 break-all flex items-center gap-2 bg-white/70 px-3 py-1.5 rounded-lg border border-[#2B2320]/10">
              <span className="font-sans font-bold text-[#922B20] text-[10px] uppercase">Active:</span>
              <a href={formatDownloadLink(downloadLink)} target="_blank" rel="noopener noreferrer" className="hover:underline text-[#922B20]">
                {downloadLink}
              </a>
            </div>
          )}
        </div>

        {/* Hero Download Card */}
        <div className="bg-[#FCFAF5] rounded-3xl p-6 sm:p-10 md:p-12 border border-[#2B2320]/10 shadow-lg shadow-[#2B2320]/5 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-[#922B20]/5 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-[#E8EFE9]/70 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-2xl mx-auto space-y-6 text-center">
            {/* App Icon + Title Lockup */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <div className="w-16 h-16 rounded-2xl bg-[#922B20] text-[#FAF7F2] p-3 shadow-md flex items-center justify-center shrink-0">
                <WelMedIcon className="w-full h-full text-[#FAF7F2]" color="#FAF7F2" />
              </div>
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2320] tracking-tight">
                  Wel<span className="text-[#922B20]">Med</span>
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#2B2320]/75">
                  Patient Clinical Memory & Medication Adherence
                </p>
              </div>
            </div>

            {/* Metadata Row */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-[#2B2320]/70 pt-1">
              <span className="font-semibold text-[#922B20]">v1.0.0 (Release)</span>
              <span aria-hidden="true" className="text-[#2B2320]/30">·</span>
              <span className="font-medium">Hosted on Google Drive</span>
              <span aria-hidden="true" className="text-[#2B2320]/30">·</span>
              <span>Requires Android 6.0+</span>
              <span aria-hidden="true" className="text-[#2B2320]/30">·</span>
              <span>100% Offline-Ready</span>
            </div>

            <p className="text-sm sm:text-base text-[#2B2320]/80 leading-relaxed max-w-xl mx-auto">
              Download the official WelMed application via Google Drive. Completely free, private on device, with no account sign-up and zero internet connection needed.
            </p>

            {/* Primary Download Button & Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5 justify-center">
              {/* Primary Drive Migration Button */}
              <button
                id="primary-download-button"
                onClick={handleDownloadClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#922B20] text-[#FAF7F2] font-semibold text-base shadow-sm hover:bg-[#782218] hover:shadow-md transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#922B20] focus-visible:ring-offset-2 cursor-pointer"
              >
                <Download className="w-5 h-5" />
                <span>
                  {isConfigured ? "Download via Google Drive" : "Connect Google Drive Link"}
                </span>
                <ExternalLink className="w-4 h-4 text-white/80" />
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white border border-[#2B2320]/15 text-xs sm:text-sm font-semibold text-[#2B2320] hover:bg-[#FAF2DD] hover:border-[#922B20]/30 transition-all cursor-pointer active:scale-95"
                title="Copy Google Drive download link"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700">Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#2B2320]/60" />
                    <span>Copy Drive Link</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setShowQrModal(true)}
                className="hidden sm:inline-flex items-center justify-center p-4 rounded-full bg-white border border-[#2B2320]/15 text-[#2B2320] hover:bg-[#FAF2DD] hover:border-[#922B20]/30 transition-all cursor-pointer"
                title="Show QR code for mobile scanning"
                aria-label="Show QR code"
              >
                <QrCode className="w-5 h-5 text-[#922B20]" />
              </button>
            </div>

            {/* Direct Link Anchor */}
            {isConfigured ? (
              <div className="text-xs text-[#2B2320]/70 flex items-center justify-center gap-2 pt-1">
                <span>Direct link:</span>
                <a
                  href={formatDownloadLink(downloadLink)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#922B20] hover:underline inline-flex items-center gap-1"
                >
                  <span>Open Google Drive File</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ) : (
              <div className="text-xs text-[#922B20] font-medium pt-1">
                Tip: Click "Connect Google Drive Link" above to paste your Drive URL.
              </div>
            )}
          </div>
        </div>

        {/* Step-by-Step Installation Guide */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold tracking-wider text-[#922B20] uppercase bg-[#922B20]/10 px-3 py-1 rounded-full border border-[#922B20]/20">
              Simple Installation Guide
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2B2320]">
              How to Install from Google Drive
            </h2>
            <p className="text-sm sm:text-base text-[#2B2320]/75">
              Installing WelMed on your Android phone takes less than a minute:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {sideloadSteps.map((stepItem) => {
              const Icon = stepItem.icon;
              return (
                <div
                  key={stepItem.step}
                  className="bg-white rounded-2xl p-6 border border-[#2B2320]/10 shadow-xs hover:border-[#922B20]/30 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-[#922B20] text-[#FBFBE2] font-mono font-bold text-sm flex items-center justify-center shadow-xs">
                          {stepItem.step}
                        </span>
                        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#922B20]">
                          {stepItem.shortLabel}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-[#FBFBE2] text-[#922B20] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2B2320] leading-snug">
                      {stepItem.title}
                    </h3>

                    <p className="text-sm text-[#2B2320]/75 leading-relaxed">
                      {stepItem.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#2B2320]/10 flex items-start gap-2 text-xs text-[#2B2320]/65 bg-[#FAF2DD]/40 p-2.5 rounded-xl">
                    <Info className="w-3.5 h-3.5 text-[#922B20] shrink-0 mt-0.5" />
                    <span>{stepItem.tip}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Zero-Cloud Privacy Guarantee */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#2B2320]/12 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2D5A34]/10 text-[#2D5A34] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2B2320]">
                Zero-Cloud Privacy Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-[#2B2320]/70">
                100% on-device medicine tracking & clinical memory
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#2B2320]/80 leading-relaxed">
            WelMed was engineered from day one as a zero-cloud medical companion. We do not require accounts, we do not track symptoms across the internet, and we do not bundle commercial ad networks or telemetry SDKs. The app runs 100% locally on your smartphone.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-[#2B2320]/75">
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#2D5A34]" />
              <span>No user account or login needed</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#2D5A34]" />
              <span>Local encrypted storage</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#2D5A34]" />
              <span>Zero telemetry or background tracking</span>
            </div>
          </div>
        </section>
      </main>

      {/* QR Code Modal */}
      {showQrModal && (
        <div
          className="fixed inset-0 z-50 bg-[#2B2320]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FAF7F2] rounded-3xl p-8 max-w-sm w-full border border-[#2B2320]/15 shadow-2xl text-center space-y-5 animate-scaleIn">
            <div className="font-serif text-xl font-bold text-[#2B2320]">
              Scan to Open Download
            </div>

            <p className="text-xs text-[#2B2320]/75">
              Scan with your Android camera to open the download page directly on your device.
            </p>

            <div className="w-52 h-52 mx-auto p-4 bg-white rounded-2xl border border-[#2B2320]/10 shadow-inner flex items-center justify-center relative">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#2B2320]">
                <rect x="10" y="10" width="24" height="24" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
                <rect x="16" y="16" width="12" height="12" rx="2" fill="currentColor" />
                <rect x="66" y="10" width="24" height="24" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
                <rect x="72" y="16" width="12" height="12" rx="2" fill="currentColor" />
                <rect x="10" y="66" width="24" height="24" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
                <rect x="16" y="72" width="12" height="12" rx="2" fill="currentColor" />
                <rect x="42" y="12" width="6" height="6" fill="currentColor" />
                <rect x="52" y="12" width="6" height="6" fill="currentColor" />
                <rect x="42" y="24" width="6" height="14" fill="currentColor" />
                <rect x="12" y="42" width="14" height="6" fill="currentColor" />
                <rect x="32" y="42" width="6" height="6" fill="currentColor" />
                <rect x="44" y="44" width="12" height="12" fill="#922B20" rx="2" />
                <rect x="62" y="42" width="8" height="6" fill="currentColor" />
                <rect x="78" y="42" width="10" height="6" fill="currentColor" />
                <rect x="42" y="62" width="6" height="14" fill="currentColor" />
                <rect x="54" y="62" width="14" height="6" fill="currentColor" />
                <rect x="74" y="62" width="14" height="6" fill="currentColor" />
                <rect x="42" y="82" width="14" height="6" fill="currentColor" />
                <rect x="64" y="74" width="8" height="14" fill="currentColor" />
              </svg>
              <div className="absolute inset-0 m-auto w-10 h-10 rounded-xl bg-white border border-[#2B2320]/20 shadow-md flex items-center justify-center p-1.5">
                <WelMedIcon className="w-full h-full text-[#922B20]" color="#922B20" />
              </div>
            </div>

            <div className="text-[11px] font-mono text-[#2B2320]/60 break-all">
              {isConfigured ? downloadLink : `${window.location.origin}/download`}
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-full bg-[#2B2320] text-white text-xs font-semibold hover:bg-black transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Drive Link Modal */}
      <DriveLinkModal
        isOpen={showDriveModal}
        onClose={() => setShowDriveModal(false)}
        onLinkUpdated={(newLink) => setDownloadLink(newLink)}
      />

      {/* Footer */}
      <footer className="border-t border-[#2B2320]/10 py-10 bg-[#FAF2DD]/30 text-center text-xs text-[#2B2320]/60 space-y-2">
        <p>WelMed — Patient Clinical Memory & Medication Adherence</p>
        <p>Hosted on Google Drive · 100% Free & Open Access</p>
      </footer>
    </div>
  );
};
