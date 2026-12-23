import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  ArrowLeft,
  Lock,
  HardDrive,
  EyeOff,
  Search,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  HeartPulse,
} from "lucide-react";
import { BrandLogo } from "../components/BrandLogo";

interface PrivacyPolicyPageProps {
  onNavigateHome: () => void;
  onNavigateProviderPortal?: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigateHome,
  onNavigateProviderPortal,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "storage" | "telemetry" | "rights" | "clinical">("all");

  const sections = [
    {
      id: "storage",
      title: "100% On-Device Storage (Zero Cloud Servers)",
      category: "storage",
      icon: HardDrive,
      content:
        "WelMed operates entirely offline-first. Every medicine schedule, dosage note, symptom entry, vital sign, and doctor consultation note is stored strictly in your physical device's local database (IndexedDB / SQLite). WelMed maintains zero backend servers, zero central databases, and zero cloud backups of your health information.",
    },
    {
      id: "telemetry",
      title: "Zero Analytics, Zero Telemetry & No Tracking Cookies",
      category: "telemetry",
      icon: EyeOff,
      content:
        "We do not use Google Analytics, Firebase Telemetry, Mixpanel, cookies, advertising trackers, or tracking pixels. The application makes no background network requests when you record symptoms or log medications. Your health habits are entirely your private concern.",
    },
    {
      id: "rights",
      title: "No Mandatory Accounts & Total Right to Permanent Erasure",
      category: "rights",
      icon: Lock,
      content:
        "You are never asked to provide your email address, phone number, real name, or date of birth to use WelMed. Because no remote user account exists, you retain absolute ownership. If you clear your browser cache or uninstall the app, 100% of your data is permanently deleted without leaving trace fragments on any external server.",
    },
    {
      id: "clinical",
      title: "Doctor-Ready Exports & Cryptographic Privacy",
      category: "clinical",
      icon: ShieldCheck,
      content:
        "When preparing for a clinical appointment, you can generate single-page PDF summaries or encrypted JSON archives. These files are compiled directly in your browser's local sandbox memory and are never uploaded to any intermediary service before you choose to print or share them directly with your doctor.",
    },
  ];

  const filteredSections = sections.filter((s) => {
    const matchesCategory = activeFilter === "all" || s.category === activeFilter;
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2320] font-sans antialiased flex flex-col selection:bg-[#8B2020]/20 selection:text-[#8B2020]">
      {/* Top Standalone Header Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#2B2320]/10 px-4 sm:px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#2B2320]/15 text-sm font-semibold text-[#2B2320] hover:bg-[#FAF2DD]/50 hover:text-[#8B2020] transition-all shadow-2xs active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <BrandLogo />
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-12">
        {/* Page Hero Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2D5A34]/10 text-[#2D5A34] text-xs font-mono font-bold tracking-wider uppercase border border-[#2D5A34]/20">
            <ShieldCheck className="w-4 h-4" />
            <span>Patient Privacy Charter</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#2B2320] tracking-tight leading-tight">
            Privacy Policy & Data Sovereignty
          </h1>

          <p className="text-base sm:text-lg text-[#2B2320]/75 leading-relaxed font-light">
            WelMed has zero cloud servers, zero trackers, and zero accounts. Your medical logs are stored exclusively on your physical hardware.
          </p>
        </div>

        {/* 3 Core Guarantee Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-[#2B2320]/10 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-[#2D5A34]/10 text-[#2D5A34] flex items-center justify-center">
              <HardDrive className="w-4 h-4" />
            </div>
            <div className="font-bold text-sm text-[#2B2320]">100% Offline-First</div>
            <p className="text-xs text-[#2B2320]/70 font-light leading-relaxed">
              Data never transmits to remote cloud databases. Stays securely inside your device sandbox.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#2B2320]/10 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-[#8B2020]/10 text-[#8B2020] flex items-center justify-center">
              <EyeOff className="w-4 h-4" />
            </div>
            <div className="font-bold text-sm text-[#2B2320]">Zero Analytics</div>
            <p className="text-xs text-[#2B2320]/70 font-light leading-relaxed">
              No telemetry, tracking pixels, advertising identifiers, or behavior cookies.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#2B2320]/10 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-xl bg-[#2B2320]/10 text-[#2B2320] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div className="font-bold text-sm text-[#2B2320]">No Accounts Required</div>
            <p className="text-xs text-[#2B2320]/70 font-light leading-relaxed">
              No email or phone signups. Uninstalling or clearing storage permanently wipes all data.
            </p>
          </div>
        </div>

        {/* Search & Topic Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#2B2320]/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search privacy clauses (e.g. storage, cookies, deletion, doctor exports)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-[#2B2320]/15 rounded-2xl text-sm placeholder:text-[#2B2320]/40 focus:outline-none focus:ring-2 focus:ring-[#8B2020] transition-all shadow-xs"
            />
          </div>

          <div className="flex items-center flex-wrap gap-2 text-xs font-semibold">
            {[
              { id: "all", label: "All Topics" },
              { id: "storage", label: "On-Device Storage" },
              { id: "telemetry", label: "No Tracking & Cookies" },
              { id: "rights", label: "User Rights & Deletion" },
              { id: "clinical", label: "Clinical Exports" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-[#8B2020] text-[#FAF7F2] shadow-xs"
                    : "bg-white text-[#2B2320]/70 border border-[#2B2320]/10 hover:border-[#8B2020]/30"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Detailed Sections List */}
        <div className="space-y-4">
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-[#2B2320]/10 shadow-xs space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FAF2DD] text-[#8B2020] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#2B2320]">
                      {section.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#2B2320]/80 leading-relaxed font-light pl-0 sm:pl-12">
                    {section.content}
                  </p>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center bg-white rounded-3xl border border-[#2B2320]/10 text-sm text-[#2B2320]/60">
              No matching privacy clauses found for "{searchQuery}".
            </div>
          )}
        </div>

        {/* Doctor & Clinic Portal Callout */}
        {onNavigateProviderPortal && (
          <div className="p-6 rounded-3xl bg-white border-2 border-[#8B2020]/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="space-y-1">
              <div className="font-bold text-sm text-[#2B2320]">Are you a doctor or clinic director?</div>
              <p className="text-xs text-[#2B2320]/70 font-light">
                Generate your clinic's permanent security code to provide routine guidance to onboarding patients.
              </p>
            </div>
            <button
              onClick={onNavigateProviderPortal}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#8B2020] text-[#FAF7F2] text-xs font-semibold hover:bg-[#721818] transition-all shadow-xs cursor-pointer whitespace-nowrap"
            >
              Provider Portal →
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#2B2320]/10 bg-white/70 py-6 px-4 sm:px-8 text-center text-xs text-[#2B2320]/60 font-light">
        <div className="max-w-5xl mx-auto flex items-center justify-center">
          <span>WelMed • The Zero-Cloud Health Companion</span>
        </div>
      </footer>
    </div>
  );
};
