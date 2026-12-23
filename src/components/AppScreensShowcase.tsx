import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  Bell,
  Pill,
  Sparkles,
  Calendar,
  Settings,
  ChevronRight,
  ChevronLeft,
  Check,
  CheckCircle2,
  ArrowRight,
  Sliders,
  Eye,
  Heart,
  FileText,
  Activity,
  Flame,
  Plus,
  Home,
  Briefcase,
  BarChart3,
  CheckSquare,
  Lock,
  Maximize2,
  Moon,
  Sun,
  Smartphone,
  Info
} from "lucide-react";
import { WelMedIcon } from "./WelMedIcon";

export interface ScreenData {
  id: string;
  number: string;
  badge: string;
  title: string;
  headline: string;
  shortDesc: string;
  clinicalImpact: string;
  color: string;
}

export const AppScreensShowcase: React.FC = () => {
  const [activeScreenIndex, setActiveScreenIndex] = useState<number>(0);
  const [deviceDarkMode, setDeviceDarkMode] = useState<boolean>(false);
  const [selectedPill, setSelectedPill] = useState<number>(0);
  const [selectedAdherenceFilter, setSelectedAdherenceFilter] = useState<string>("all");
  const [patientName, setPatientName] = useState<string>("Asha Patel");
  const [doctorName, setDoctorName] = useState<string>("Dr. Rao");
  const [clinicCode, setClinicCode] = useState<string>("CLINIC-7704");
  const [hapticEnabled, setHapticEnabled] = useState<boolean>(true);
  const [exactAlarmsEnabled, setExactAlarmsEnabled] = useState<boolean>(true);
  const [morningDoseTaken, setMorningDoseTaken] = useState<boolean>(false);

  const screens: ScreenData[] = [
    {
      id: "welcome",
      number: "01",
      badge: "Private Sanctuary",
      title: "Sanctuary Welcome",
      headline: "100% Offline Clinical Sanctuary",
      shortDesc:
        "Every dose, symptom, and feeling is stored strictly on your device. Zero forced cloud sync, zero tracking, zero portal passwords to remember.",
      clinicalImpact:
        "Guarantees total privacy and instant accessibility even in remote clinics, rural transit, or hospital wings without cellular signal.",
      color: "#8B2020",
    },
    {
      id: "clinic",
      number: "02",
      badge: "Physician Attribution",
      title: "Clinic & Doctor Profile",
      headline: "Personalized Doctor Summary",
      shortDesc:
        "Pairs your profile with your attending physician and clinic verification code to automatically generate one-page consultation reports.",
      clinicalImpact:
        "Transforms fragmented memories into an accredited 60-second summary your doctor can review in seconds.",
      color: "#2B4B34",
    },
    {
      id: "medicine",
      number: "03",
      badge: "Visual Safety Matcher",
      title: "Visual Pill Entry",
      headline: "Visual Form & Pill Recognition",
      shortDesc:
        "Match medicines by their real appearance—color half-tones, capsules, or round tablets—with customizable timing windows.",
      clinicalImpact:
        "Eliminates medication mix-ups caused by confusing generic names and look-alike prescription bottles.",
      color: "#8B2020",
    },
    {
      id: "daily",
      number: "04",
      badge: "Daily Companion",
      title: "Daily Overview & Routine",
      headline: "Gentle Dose Score & Timeline",
      shortDesc:
        "Real-time dose score, streak tracker, consistency insights, and 1-tap logging designed for effortless morning and evening adherence.",
      clinicalImpact:
        "Provides encouraging, guilt-free feedback that reinforces positive long-term therapeutic habits.",
      color: "#7A5A1B",
    },
    {
      id: "overall",
      number: "05",
      badge: "Longitudinal Analytics",
      title: "90-Day Adherence Matrix",
      headline: "Clinical Consistency Matrix",
      shortDesc:
        "Interactive 90-day color-coded heat map showing intake patterns across your entire prescription course with rolling stats.",
      clinicalImpact:
        "Allows doctors to quickly correlate adherence trends with lab work and biomarker changes during follow-ups.",
      color: "#2B4B34",
    },
    {
      id: "settings",
      number: "06",
      badge: "Clinical Control",
      title: "Sanctuary Settings & Alarms",
      headline: "Exact Alarms & Night Sanctuary",
      shortDesc:
        "Low-light eye-safe night mode, tactile haptic confirmations, OS battery optimization bypass, and instant PDF report exports.",
      clinicalImpact:
        "Ensures life-critical cardiac, diabetic, or oncology doses sound on time without being killed by Android/iOS background sleep.",
      color: "#8B2020",
    },
  ];

  const currentScreen = screens[activeScreenIndex];

  const pillOptions = [
    { label: "Capsule (Red/White)", topColor: "#8B2020", bottomColor: "#FFFFFF" },
    { label: "Capsule (Green/White)", topColor: "#2E7D32", bottomColor: "#FFFFFF" },
    { label: "Capsule (Yellow)", topColor: "#EAB308", bottomColor: "#FDE047" },
    { label: "Capsule (Blue/White)", topColor: "#1D4ED8", bottomColor: "#FFFFFF" },
    { label: "Tablet (Round White)", isTablet: true, color: "#F3F4F6" },
  ];

  // Adherence grid data generation (90 days)
  const adherenceDays = Array.from({ length: 90 }, (_, i) => {
    // A realistic adherence pattern: ~75% taken, some missed, some partial
    if (i % 7 === 5 || i % 14 === 3) return "missed";
    if (i % 9 === 0) return "partial";
    return "full";
  });

  return (
    <section id="app-screens" className="py-20 md:py-32 bg-[#FAF7F2] relative overflow-hidden border-t border-[#2B2320]/8">
      {/* Soft Ambient Background Aura */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#FAF2DD]/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-[#8B2020]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8B2020]/10 border border-[#8B2020]/20 text-[#8B2020] text-xs font-mono font-bold tracking-widest uppercase"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#8B2020]" />
            <span>Interactive App Screen Tour</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2320] tracking-tight"
          >
            Inside WelMed: Designed with Clinical Clarity.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg text-[#2B2320]/80 leading-relaxed max-w-2xl mx-auto"
          >
            Explore the core screens of the WelMed companion. High-contrast, calm typography, and zero visual clutter designed for patient ease and doctor collaboration.
          </motion.p>
        </div>

        {/* Clean Interactive Showcase Grid */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Screen Deep Dive & Navigation */}
            <div className="lg:col-span-6 space-y-6 text-left order-2 lg:order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreen.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-6"
                >
                  {/* Eyebrow & Number */}
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-3.5 py-1 rounded-full bg-[#8B2020]/10 text-[#8B2020] border border-[#8B2020]/20">
                      SCREEN {currentScreen.number} OF 06
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B2320] leading-tight">
                    {currentScreen.headline}
                  </h3>

                  {/* Description */}
                  <p className="text-base sm:text-lg text-[#2B2320]/80 leading-relaxed font-normal">
                    {currentScreen.shortDesc}
                  </p>

                  {/* Clinical Impact Callout Card (High Contrast) */}
                  <div className="bg-[#FCFAF5] rounded-2xl p-5 border border-[#2B2320]/12 shadow-sm space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#8B2020]">
                      <Heart className="w-4 h-4 text-[#8B2020]" />
                      <span>Why This Matters for Patient Care</span>
                    </div>
                    <p className="text-sm text-[#2B2320]/85 leading-relaxed">
                      {currentScreen.clinicalImpact}
                    </p>
                  </div>

                  {/* Sleek Minimal Screen Step Navigator */}
                  <div className="pt-2 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveScreenIndex((prev) => (prev > 0 ? prev - 1 : screens.length - 1))
                      }
                      className="w-10 h-10 rounded-full bg-[#FCFAF5] border border-[#2B2320]/15 hover:bg-[#8B2020] hover:text-white hover:border-[#8B2020] text-[#2B2320] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                      aria-label="Previous Screen"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {screens.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveScreenIndex(idx)}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            activeScreenIndex === idx
                              ? "w-8 bg-[#8B2020]"
                              : "w-2.5 bg-[#2B2320]/20 hover:bg-[#2B2320]/40"
                          }`}
                          aria-label={`Go to screen ${idx + 1}`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveScreenIndex((prev) => (prev < screens.length - 1 ? prev + 1 : 0))
                      }
                      className="w-10 h-10 rounded-full bg-[#FCFAF5] border border-[#2B2320]/15 hover:bg-[#8B2020] hover:text-white hover:border-[#8B2020] text-[#2B2320] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                      aria-label="Next Screen"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

              {/* Right Column: Realistic Phone Mockup with Crisp Display */}
              <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
                <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
                  
                  {/* Outer Rim Glow & Realistic Shadow */}
                  <div className="absolute -inset-4 bg-gradient-to-b from-[#8B2020]/10 via-[#2B2320]/5 to-transparent rounded-[52px] blur-2xl pointer-events-none" />

                  {/* Physical Device Outer Frame (Titanium Obsidian Bezel) */}
                  <div className="relative rounded-[48px] bg-[#1E1917] p-3 sm:p-3.5 shadow-[0_25px_60px_-15px_rgba(43,35,32,0.3)] border border-[#3D3430] ring-1 ring-[#FFFFFF]/10">
                    
                    {/* Device Speaker Bar & Top Island */}
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#141110] rounded-full z-30 flex items-center justify-center">
                      <div className="w-12 h-1 bg-[#2B2320] rounded-full mr-2" />
                      <div className="w-2.5 h-2.5 bg-[#1F2937] rounded-full border border-[#374151]" />
                    </div>

                    {/* Phone Screen Glass Container (1:1 High-Contrast WelMed Screen) */}
                    <div
                      className={`relative rounded-[38px] overflow-hidden transition-colors duration-500 min-h-[640px] flex flex-col justify-between select-none ${
                        deviceDarkMode ? "bg-[#181413] text-[#FAF7F2]" : "bg-[#FAF7F2] text-[#2B2320]"
                      }`}
                      style={{
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)",
                      }}
                    >
                      {/* Top Status Bar */}
                      <div className="pt-2 px-6 flex items-center justify-between text-[11px] font-mono font-medium z-20 opacity-80">
                        <span>9:41</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px]">5G</span>
                          <div className="w-5 h-2.5 rounded-sm border border-current p-0.5 flex items-center">
                            <div className="w-full h-full bg-current rounded-2xs" />
                          </div>
                        </div>
                      </div>

                      {/* Screen Content Wrapper */}
                      <div className="px-4 py-3 flex-1 flex flex-col justify-between overflow-y-auto relative z-10">
                        {renderScreenContent({
                          screenId: currentScreen.id,
                          darkMode: deviceDarkMode,
                          selectedPill,
                          setSelectedPill,
                          selectedAdherenceFilter,
                          setSelectedAdherenceFilter,
                          patientName,
                          setPatientName,
                          doctorName,
                          setDoctorName,
                          clinicCode,
                          setClinicCode,
                          hapticEnabled,
                          setHapticEnabled,
                          exactAlarmsEnabled,
                          setExactAlarmsEnabled,
                          morningDoseTaken,
                          setMorningDoseTaken,
                          onNextScreen: () =>
                            setActiveScreenIndex((prev) => (prev < screens.length - 1 ? prev + 1 : 0)),
                          pillOptions,
                          adherenceDays,
                        })}
                      </div>

                      {/* Bottom iOS Home Indicator Bar */}
                      <div className="pb-2 pt-1 flex justify-center z-20">
                        <div
                          className={`w-32 h-1 rounded-full ${
                            deviceDarkMode ? "bg-[#FAF7F2]/30" : "bg-[#2B2320]/25"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

      </div>
    </section>
  );
};

// ============================================================================
// INDIVIDUAL SCREEN RENDERERS WITH HIGH-CONTRAST AND CRISP LAYOUTS
// ============================================================================

interface ScreenRendererProps {
  screenId: string;
  darkMode: boolean;
  selectedPill: number;
  setSelectedPill: (idx: number) => void;
  selectedAdherenceFilter: string;
  setSelectedAdherenceFilter: (val: string) => void;
  patientName: string;
  setPatientName: (val: string) => void;
  doctorName: string;
  setDoctorName: (val: string) => void;
  clinicCode: string;
  setClinicCode: (val: string) => void;
  hapticEnabled: boolean;
  setHapticEnabled: (val: boolean) => void;
  exactAlarmsEnabled: boolean;
  setExactAlarmsEnabled: (val: boolean) => void;
  morningDoseTaken: boolean;
  setMorningDoseTaken: (val: boolean) => void;
  onNextScreen: () => void;
  pillOptions: Array<{ label: string; topColor?: string; bottomColor?: string; isTablet?: boolean; color?: string }>;
  adherenceDays: Array<string>;
}

function renderScreenContent(props: ScreenRendererProps) {
  const { screenId, darkMode } = props;

  const cardBg = darkMode
    ? "bg-[#25201E] border-[#3D3430] text-[#FAF7F2]"
    : "bg-[#FFFFFF] border-[#2B2320]/15 text-[#2B2320]";

  const subtextClass = darkMode ? "text-[#FAF7F2]/70" : "text-[#2B2320]/75";
  const mutedTextClass = darkMode ? "text-[#FAF7F2]/50" : "text-[#2B2320]/60";
  const inputBg = darkMode
    ? "bg-[#181413] border-[#4A403B] text-[#FAF7F2]"
    : "bg-[#FCFAF5] border-[#2B2320]/20 text-[#2B2320]";

  switch (screenId) {
    // -------------------------------------------------------------
    // SCREEN 1: WELCOME / SANCTUARY ONBOARDING
    // -------------------------------------------------------------
    case "welcome":
      return (
        <div className="space-y-4 pt-1 flex flex-col justify-between h-full">
          {/* Top Progress & Skip */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-1.5 rounded-full bg-[#8B2020]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
            </div>
            <span className={`text-xs font-semibold ${mutedTextClass} cursor-pointer hover:underline`}>
              Skip
            </span>
          </div>

          {/* Logo & Welcome Header */}
          <div className="space-y-3 pt-2 text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#FFFFFF] shadow-sm border border-[#2B2320]/10 flex items-center justify-center">
                <WelMedIcon className="w-6 h-6 text-[#2B2320]" />
              </div>
              <span className="font-serif text-2xl font-bold text-[#8B2020] tracking-tight">
                WelMed
              </span>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8B2020] font-bold">
                SANCTUARY
              </span>
              <h4 className="font-serif text-3xl font-bold tracking-tight">
                Welcome!
              </h4>
              <p className={`text-xs ${subtextClass} pt-1 leading-relaxed`}>
                You and your health data are safe. We are here to help you manage your treatment with clarity, calm, and clinical memory.
              </p>
            </div>
          </div>

          {/* Highlighted Offline Card */}
          <div className={`p-4 rounded-2xl border shadow-sm space-y-3 text-left ${cardBg}`}>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8B2020]" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8B2020]">
                OFFLINE CLINICAL MEMORY
              </span>
            </div>
            <p className={`text-xs ${subtextClass} leading-relaxed`}>
              Every dose, symptom, and feeling is stored locally on this phone. No forced cloud sync, no tracking, and no portal friction.
            </p>
            <div className="pt-1">
              <div className="px-3 py-1.5 rounded-full bg-[#E8EFE9] border border-[#2B4B34]/20 text-[#2B4B34] text-[11px] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2B4B34] shrink-0" />
                <span>100% Private • Always Accessible Offline</span>
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-2">
            <button
              onClick={props.onNextScreen}
              className="w-full py-3.5 rounded-full bg-[#8B2020] hover:bg-[#721818] text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98"
            >
              <span>CONTINUE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      );

    // -------------------------------------------------------------
    // SCREEN 2: CLINIC PROFILE
    // -------------------------------------------------------------
    case "clinic":
      return (
        <div className="space-y-4 pt-1 flex flex-col justify-between h-full text-left">
          {/* Top Progress & Skip */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
              <div className="w-6 h-1.5 rounded-full bg-[#8B2020]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
            </div>
            <span className={`text-xs font-semibold ${mutedTextClass} cursor-pointer hover:underline`}>
              Skip
            </span>
          </div>

          {/* Header */}
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#8B2020] font-bold">
              PHYSICIAN ATTRIBUTION
            </span>
            <h4 className="font-serif text-2xl font-bold tracking-tight">
              Your Clinic Profile
            </h4>
            <p className={`text-xs ${subtextClass} leading-relaxed`}>
              Enter your name and clinic security code to personalize your 60-second doctor consultation report.
            </p>
          </div>

          {/* Form Fields Card */}
          <div className={`p-4 rounded-2xl border shadow-sm space-y-3.5 ${cardBg}`}>
            <div>
              <label className="block text-[11px] font-bold mb-1">Your Name</label>
              <input
                type="text"
                value={props.patientName}
                onChange={(e) => props.setPatientName(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl text-xs border outline-none font-medium ${inputBg}`}
                placeholder="e.g. Asha Patel"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold mb-1">Doctor Name</label>
              <input
                type="text"
                value={props.doctorName}
                onChange={(e) => props.setDoctorName(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl text-xs border outline-none font-medium ${inputBg}`}
                placeholder="e.g. Dr. Rao"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold mb-1">
                Clinic Security Code (Case-Sensitive)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={props.clinicCode}
                  onChange={(e) => props.setClinicCode(e.target.value)}
                  className={`w-full px-3 py-2 pr-8 rounded-xl text-xs border outline-none font-mono font-semibold ${inputBg}`}
                  placeholder="CLINIC-7704"
                />
                <CheckCircle2 className="w-4 h-4 text-[#2B4B34] absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-2">
            <button
              onClick={props.onNextScreen}
              className="w-full py-3.5 rounded-full bg-[#8B2020] hover:bg-[#721818] text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98"
            >
              <span>CONTINUE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      );

    // -------------------------------------------------------------
    // SCREEN 3: ADD MEDICINE & VISUAL PILL MATCHER
    // -------------------------------------------------------------
    case "medicine":
      return (
        <div className="space-y-3.5 pt-1 flex flex-col justify-between h-full text-left">
          {/* Top Progress & Skip */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
              <div className="w-6 h-1.5 rounded-full bg-[#8B2020]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B2320]/20" />
            </div>
            <span className={`text-xs font-semibold ${mutedTextClass} cursor-pointer hover:underline`}>
              Skip
            </span>
          </div>

          {/* Header */}
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#8B2020] font-bold">
              MEDICINE ENTRY
            </span>
            <h4 className="font-serif text-2xl font-bold tracking-tight">
              Add Your Medicine
            </h4>
            <p className={`text-xs ${subtextClass} leading-relaxed`}>
              Enter your current prescription or supplement now to setup reminders.
            </p>
          </div>

          {/* Visual Pill Picker Card */}
          <div className={`p-3.5 rounded-2xl border shadow-sm space-y-2.5 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Visual Pill / Form Match</span>
              <span className="text-[10px] font-mono font-bold text-[#8B2020]">Required for Safety</span>
            </div>

            {/* Pill options carousel / horizontal row */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {props.pillOptions.map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => props.setSelectedPill(idx)}
                  className={`p-2 rounded-xl border flex flex-col items-center justify-center min-w-[62px] gap-1.5 transition-all ${
                    props.selectedPill === idx
                      ? "border-[#8B2020] ring-2 ring-[#8B2020]/20 bg-[#8B2020]/5"
                      : "border-[#2B2320]/15 hover:border-[#2B2320]/30"
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] shadow-2xs flex items-center justify-center border border-[#2B2320]/10">
                    {pill.isTablet ? (
                      <div className="w-4 h-4 rounded-full bg-[#E5E7EB] border border-gray-300" />
                    ) : (
                      <div className="w-5 h-2.5 rounded-full overflow-hidden flex border border-gray-300 transform -rotate-45">
                        <div className="w-1/2 h-full" style={{ backgroundColor: pill.topColor }} />
                        <div className="w-1/2 h-full" style={{ backgroundColor: pill.bottomColor }} />
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] font-medium leading-tight text-center truncate max-w-[58px]">
                    {pill.label.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Medicine Details Card */}
          <div className={`p-3.5 rounded-2xl border shadow-sm space-y-2.5 ${cardBg}`}>
            <div>
              <label className="block text-[11px] font-bold mb-1">Medicine Name</label>
              <input
                type="text"
                defaultValue="Metformin 500mg"
                className={`w-full px-3 py-2 rounded-xl text-xs border outline-none font-medium ${inputBg}`}
                placeholder="e.g. Paracetamol, Metformin"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="block text-[11px] font-bold">Category</span>
                <span className="text-[10px] text-[#8B2020] font-mono font-semibold">Window: ±120m</span>
              </div>
              <select
                className={`px-3 py-1.5 rounded-xl text-xs border outline-none font-medium ${inputBg}`}
                defaultValue="Antidiabetic"
              >
                <option value="Antidiabetic">Antidiabetic</option>
                <option value="Cardiovascular">Cardiovascular</option>
                <option value="Supplement">Supplement</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-1">
            <button
              onClick={props.onNextScreen}
              className="w-full py-3.5 rounded-full bg-[#8B2020] hover:bg-[#721818] text-[#FAF7F2] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-98"
            >
              <span>SKIP / CONTINUE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      );

    // -------------------------------------------------------------
    // SCREEN 4: DAILY OVERVIEW (HOME COMPANION)
    // -------------------------------------------------------------
    case "daily":
      return (
        <div className="space-y-3 pt-1 flex flex-col justify-between h-full text-left">
          {/* Top Bar Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChevronLeft className="w-4 h-4 text-[#8B2020] cursor-pointer" />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#8B2020] font-bold block">
                  DAILY OVERVIEW
                </span>
                <h4 className="font-serif text-lg font-bold leading-none">
                  Good Evening.
                </h4>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-[#8B2020]/10 text-[#8B2020] text-[10px] font-mono font-bold">
                SEP 13
              </span>
              <Settings className="w-4 h-4 text-[#2B2320]/70 cursor-pointer" />
            </div>
          </div>

          {/* Weekly Score Gauge Card */}
          <div className={`p-3.5 rounded-2xl border shadow-sm ${cardBg}`}>
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#2B2320]/60 font-bold block">
                  WEEKLY DOSE SCORE
                </span>
                <div className="text-xl font-bold font-serif text-[#2B2320]">
                  {props.morningDoseTaken ? "86% Adherence" : "36% Adherence"}
                </div>
                <div className="text-[10px] text-[#8B2020] font-medium pt-0.5">
                  {props.morningDoseTaken ? "All today's doses taken" : "Action needed on morning doses"}
                </div>
              </div>

              {/* Circular Gauge Ring */}
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-gray-200 stroke-current"
                    strokeWidth="3.5"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#8B2020] stroke-current"
                    strokeDasharray={props.morningDoseTaken ? "86, 100" : "36, 100"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="absolute text-[11px] font-bold font-mono">
                  {props.morningDoseTaken ? "86%" : "36%"}
                </span>
              </div>
            </div>

            {/* Last 5 days indicator bar */}
            <div className="pt-2.5 mt-2 border-t border-[#2B2320]/10 flex items-center justify-between text-[10px]">
              <span className={mutedTextClass}>Last 5 Days:</span>
              <div className="flex gap-1.5">
                <span className="w-5 h-1.5 rounded-full bg-[#2B4B34]" />
                <span className="w-5 h-1.5 rounded-full bg-[#2B4B34]" />
                <span className="w-5 h-1.5 rounded-full bg-[#2B4B34]" />
                <span className="w-5 h-1.5 rounded-full bg-[#8B2020]" />
                <span className={`w-5 h-1.5 rounded-full ${props.morningDoseTaken ? "bg-[#2B4B34]" : "bg-[#8B2020]"}`} />
              </div>
            </div>
          </div>

          {/* Consistency Insight Card (Sage green tint) */}
          <div className="p-3 rounded-2xl bg-[#E8EFE9] border border-[#2B4B34]/20 text-[#2B4B34] text-left flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#2B4B34] shrink-0 mt-0.5" />
            <div className="text-[11px] leading-tight">
              <span className="font-bold block">Consistency Insight</span>
              <span className="text-[10px] opacity-90">
                Adherence is below prescribed therapeutic targets. Tap doses below to log intake.
              </span>
            </div>
          </div>

          {/* Streak Card */}
          <div className={`p-2.5 px-3.5 rounded-2xl border shadow-2xs flex items-center justify-between ${cardBg}`}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center">
                <Flame className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <span className="text-xs font-bold block">
                  {props.morningDoseTaken ? "1 Day Streak" : "0 Day Streak"}
                </span>
                <span className="text-[10px] text-[#2B2320]/60">
                  {props.morningDoseTaken ? "Streak active!" : "Start your streak today"}
                </span>
              </div>
            </div>
            <button
              onClick={() => props.setMorningDoseTaken(!props.morningDoseTaken)}
              className="px-2.5 py-1 rounded-full bg-[#8B2020] text-white text-[10px] font-bold"
            >
              {props.morningDoseTaken ? "Logged ✓" : "Log Now"}
            </button>
          </div>

          {/* Upcoming Today Dose Item */}
          <div className={`p-3 rounded-2xl border shadow-2xs flex items-center justify-between ${cardBg}`}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center">
                <div className="w-4 h-2 rounded-full bg-[#8B2020] transform -rotate-45" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#2B2320]">Metformin 500mg</div>
                <div className="text-[10px] text-[#2B2320]/60">500 mg • After meals</div>
              </div>
            </div>
            <button
              onClick={() => props.setMorningDoseTaken(!props.morningDoseTaken)}
              className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                props.morningDoseTaken
                  ? "bg-[#2B4B34] border-[#2B4B34] text-white"
                  : "border-[#2B2320]/30 hover:border-[#8B2020]"
              }`}
            >
              {props.morningDoseTaken && <Check className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Bottom App Navigation Bar */}
          <div className="pt-2 border-t border-[#2B2320]/10 flex items-center justify-around text-[10px] font-semibold text-[#2B2320]/70">
            <div className="flex flex-col items-center gap-0.5 text-[#8B2020]">
              <Home className="w-4 h-4" />
              <span>HOME</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-[#2B2320] cursor-pointer">
              <Briefcase className="w-4 h-4" />
              <span>SPECIFIC</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-[#2B2320] cursor-pointer">
              <BarChart3 className="w-4 h-4" />
              <span>OVERALL</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-[#2B2320] cursor-pointer">
              <CheckSquare className="w-4 h-4" />
              <span>CHECKLIST</span>
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------
    // SCREEN 5: OVERALL PERFORMANCE / 90-DAY MATRIX
    // -------------------------------------------------------------
    case "overall":
      return (
        <div className="space-y-3 pt-1 flex flex-col justify-between h-full text-left">
          {/* Top Bar Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChevronLeft className="w-4 h-4 text-[#8B2020] cursor-pointer" />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#8B2020] font-bold block">
                  HEALTH GALLERY
                </span>
                <h4 className="font-serif text-lg font-bold leading-none">
                  Overall Performance
                </h4>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#2B2320]/70 cursor-pointer" />
            </div>
          </div>

          {/* Medication Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            {["All Medications", "Metformin 500mg", "Vitamin D3"].map((tab, i) => (
              <button
                key={i}
                onClick={() => props.setSelectedAdherenceFilter(tab)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap transition-all ${
                  props.selectedAdherenceFilter === tab || (i === 0 && props.selectedAdherenceFilter === "all")
                    ? "bg-[#8B2020] text-white"
                    : "bg-[#2B2320]/10 text-[#2B2320]/80"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 90-Day Adherence Map Matrix Card */}
          <div className={`p-3 rounded-2xl border shadow-sm space-y-2.5 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-serif">90-Day Adherence Map</span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#8B2020]/10 text-[#8B2020] font-bold">
                Rolling 90 Days
              </span>
            </div>

            {/* Matrix Heatmap Blocks (10 cols x 7 rows) */}
            <div className="grid grid-cols-10 gap-1 pt-1">
              {props.adherenceDays.slice(0, 70).map((status, idx) => (
                <div
                  key={idx}
                  className={`w-full aspect-square rounded-xs transition-transform hover:scale-125 ${
                    status === "full"
                      ? "bg-[#2B4B34]"
                      : status === "partial"
                      ? "bg-amber-500"
                      : "bg-[#8B2020]"
                  }`}
                  title={`Day ${idx + 1}: ${status}`}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-between text-[10px] font-mono pt-1">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#2B4B34]" />
                  <span>FULL</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" />
                  <span>PARTIAL</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#8B2020]" />
                  <span>MISSED</span>
                </div>
              </div>
              <span className="text-[#2B4B34] font-bold">78% Target</span>
            </div>

            <p className="text-[10px] text-[#2B2320]/70 border-t border-[#2B2320]/10 pt-1.5 leading-tight">
              📈 Consistency is +14% higher than last 30-day baseline cycle.
            </p>
          </div>

          {/* Course Overview Card */}
          <div className={`p-3 rounded-2xl border shadow-2xs ${cardBg}`}>
            <span className="text-[10px] font-bold font-mono uppercase text-[#2B2320]/60 block mb-1">
              Course Overview
            </span>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-base font-bold font-serif text-[#8B2020]">2</div>
                <div className="text-[9px] text-[#2B2320]/60">Active Meds</div>
              </div>
              <div>
                <div className="text-base font-bold font-serif text-[#2B4B34]">2</div>
                <div className="text-[9px] text-[#2B2320]/60">Prescriptions</div>
              </div>
              <div>
                <div className="text-base font-bold font-serif text-[#2B2320]">14d</div>
                <div className="text-[9px] text-[#2B2320]/60">Active Course</div>
              </div>
            </div>
          </div>

          {/* Bottom App Navigation Bar */}
          <div className="pt-2 border-t border-[#2B2320]/10 flex items-center justify-around text-[10px] font-semibold text-[#2B2320]/70">
            <div className="flex flex-col items-center gap-0.5 hover:text-[#2B2320] cursor-pointer">
              <Home className="w-4 h-4" />
              <span>HOME</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-[#2B2320] cursor-pointer">
              <Briefcase className="w-4 h-4" />
              <span>SPECIFIC</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#8B2020]">
              <BarChart3 className="w-4 h-4" />
              <span>OVERALL</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 hover:text-[#2B2320] cursor-pointer">
              <CheckSquare className="w-4 h-4" />
              <span>CHECKLIST</span>
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------
    // SCREEN 6: SANCTUARY SETTINGS & EXACT ALARMS
    // -------------------------------------------------------------
    case "settings":
      return (
        <div className="space-y-3 pt-1 flex flex-col justify-between h-full text-left">
          {/* Top Bar Header */}
          <div className="flex items-center gap-2">
            <ChevronLeft className="w-4 h-4 text-[#8B2020] cursor-pointer" />
            <h4 className="font-serif text-lg font-bold">
              Menu & Sanctuary Settings
            </h4>
          </div>

          {/* Profile Card */}
          <div className={`p-3 rounded-2xl border shadow-sm flex items-center gap-3 ${cardBg}`}>
            <div className="w-10 h-10 rounded-full bg-[#FFFFFF] shadow-sm border border-[#2B2320]/10 flex items-center justify-center shrink-0">
              <WelMedIcon className="w-6 h-6 text-[#2B2320]" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-sm text-[#2B2320]">WelMed Sanctuary</div>
              <div className="text-[11px] text-[#8B2020] font-semibold">Patient: Asha Patel</div>
              <div className="text-[10px] text-[#2B2320]/60">Care: Primary Care Physician</div>
            </div>
          </div>

          {/* Section 1: Appearance */}
          <div className="space-y-2">
            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#8B2020]">
              APPEARANCE & ATMOSPHERE
            </span>

            <div className={`p-3 rounded-2xl border shadow-2xs flex items-center justify-between ${cardBg}`}>
              <div className="space-y-0.5 pr-2">
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <Moon className="w-3.5 h-3.5 text-[#8B2020]" />
                  <span>Dark / Night Sanctuary Mode</span>
                </div>
                <div className="text-[10px] text-[#2B2320]/60 leading-tight">
                  Gentle moonlit palette for low-light evening doses
                </div>
              </div>
              <button
                onClick={() => props.setExactAlarmsEnabled(!props.exactAlarmsEnabled)}
                className={`w-10 h-6 rounded-full transition-colors relative p-0.5 shrink-0 ${
                  darkMode ? "bg-[#8B2020]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    darkMode ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            <div className={`p-3 rounded-2xl border shadow-2xs flex items-center justify-between ${cardBg}`}>
              <div className="space-y-0.5 pr-2">
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#8B2020]" />
                  <span>Haptic & Vibration Feedback</span>
                </div>
                <div className="text-[10px] text-[#2B2320]/60 leading-tight">
                  Tactile confirmation when confirming medication doses
                </div>
              </div>
              <button
                onClick={() => props.setHapticEnabled(!props.hapticEnabled)}
                className={`w-10 h-6 rounded-full transition-colors relative p-0.5 shrink-0 ${
                  props.hapticEnabled ? "bg-[#8B2020]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    props.hapticEnabled ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Section 2: Clinical Alerts */}
          <div className="space-y-2">
            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#8B2020]">
              CLINICAL ALERTS & EXACT TIMING
            </span>

            <div className={`p-3 rounded-2xl border shadow-2xs flex items-center justify-between ${cardBg}`}>
              <div className="space-y-0.5 pr-2">
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-[#8B2020]" />
                  <span>Exact Clinical Alarms</span>
                </div>
                <div className="text-[10px] text-[#2B2320]/60 leading-tight">
                  Bypass OS battery optimization to ensure critical doses are never missed
                </div>
              </div>
              <button
                onClick={() => props.setExactAlarmsEnabled(!props.exactAlarmsEnabled)}
                className={`w-10 h-6 rounded-full transition-colors relative p-0.5 shrink-0 ${
                  props.exactAlarmsEnabled ? "bg-[#8B2020]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                    props.exactAlarmsEnabled ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Action Row */}
          <div className={`p-2.5 px-3 rounded-2xl border shadow-2xs flex items-center justify-between cursor-pointer hover:bg-gray-50 ${cardBg}`}>
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-[#8B2020]" />
              <span className="text-xs font-bold">Export Official Clinical PDF</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#2B2320]/60" />
          </div>
        </div>
      );

    default:
      return null;
  }
}
