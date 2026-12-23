import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TrustSection } from "./components/TrustSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { DownloadSection } from "./components/DownloadSection";
import { ClosingSection } from "./components/ClosingSection";
import { AmbientLeafDecorations } from "./components/AmbientLeafDecorations";
import { PhysicsCanvas } from "./PhysicsCanvas";
import { AmbientTreeSilhouette } from "./components/AmbientTreeSilhouette";
import { AestheticPalette } from "./components/AmbientController";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { ProviderPortalPage } from "./pages/ProviderPortalPage";
import { PatientAppSimulator } from "./components/PatientAppSimulator";
import { DownloadPage } from "./pages/DownloadPage";

export type AppView = "home" | "privacy" | "provider-portal" | "patient-app" | "download";

export default function App() {
  const [currentPalette, setCurrentPalette] = useState<AestheticPalette>("terracotta");
  const [burstTriggerKey, setBurstTriggerKey] = useState<number>(0);
  const [currentView, setCurrentView] = useState<AppView>("home");
  const [patientAppInitialCode, setPatientAppInitialCode] = useState<string>("ABCD-1234");
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(false);

  // Initialize to correct page on initial load, listening for intentional navigation events
  useEffect(() => {
    const handleUrlSync = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      if (
        path === "/download" ||
        path.startsWith("/download/") ||
        hash === "#download" ||
        hash === "#download-page" ||
        hash === "#download-apk" ||
        hash === "#apk"
      ) {
        setCurrentView("download");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#privacy" || hash === "#privacy-policy" || path === "/privacy") {
        setCurrentView("privacy");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (
        hash === "#for-doctors" ||
        hash === "#provider-portal" ||
        hash === "#generate-security-code" ||
        hash === "#doctors" ||
        hash === "#doctor-portal" ||
        path === "/portal" ||
        path === "/provider-portal"
      ) {
        setCurrentView("provider-portal");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (hash === "#patient-app" || hash === "#lookup" || hash === "#mobile-app") {
        setCurrentView("patient-app");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setCurrentView("home");
      }
    };

    handleUrlSync();

    window.addEventListener("hashchange", handleUrlSync);
    window.addEventListener("popstate", handleUrlSync);
    return () => {
      window.removeEventListener("hashchange", handleUrlSync);
      window.removeEventListener("popstate", handleUrlSync);
    };
  }, []);

  const navigateTo = (view: AppView, param?: string) => {
    setCurrentView(view);
    if (view === "download") {
      try {
        history.pushState(null, "", "/download");
      } catch {
        window.location.hash = "#download";
      }
    } else if (view === "privacy") {
      window.location.hash = "#privacy";
    } else if (view === "provider-portal") {
      window.location.hash = "#for-doctors";
    } else if (view === "patient-app") {
      if (param) setPatientAppInitialCode(param);
      window.location.hash = "#patient-app";
    } else {
      try {
        if (window.location.pathname === "/download") {
          history.pushState(null, "", "/");
        } else {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      } catch {}
      window.location.hash = "";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getBgThemeClass = () => {
    switch (currentPalette) {
      case "matcha":
        return "bg-[#F5F8F5]";
      case "saffron":
        return "bg-[#FAF6EE]";
      case "indigo":
        return "bg-[#F4F6FB]";
      case "terracotta":
      default:
        return "bg-[#FAF7F2]";
    }
  };

  // FULL SCREEN DEDICATED VIEWS
  if (currentView === "download") {
    return (
      <DownloadPage
        onNavigateHome={() => navigateTo("home")}
        onNavigateProviderPortal={() => navigateTo("provider-portal")}
        onNavigatePatientApp={() => navigateTo("patient-app")}
      />
    );
  }

  if (currentView === "privacy") {
    return (
      <PrivacyPolicyPage
        onNavigateHome={() => navigateTo("home")}
        onNavigateProviderPortal={() => navigateTo("provider-portal")}
      />
    );
  }

  if (currentView === "provider-portal") {
    return (
      <ProviderPortalPage
        onNavigateHome={() => navigateTo("home")}
        onNavigatePatientApp={(code) => navigateTo("patient-app", code)}
      />
    );
  }

  if (currentView === "patient-app") {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        {/* Sticky top sub-header to return */}
        <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#2B2320]/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
          <button
            onClick={() => navigateTo("home")}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF2DD]/50 hover:text-[#8B2020] transition-all cursor-pointer"
          >
            <span>← Back to Public Website</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo("provider-portal")}
              className="px-3.5 py-1.5 rounded-full bg-[#8B2020] text-[#FAF7F2] text-xs font-semibold hover:bg-[#721818] transition-colors cursor-pointer shadow-2xs"
            >
              Doctor Portal
            </button>
          </div>
        </header>
        <PatientAppSimulator
          initialCode={patientAppInitialCode}
          onNavigateDoctorPortal={() => navigateTo("provider-portal")}
        />
      </div>
    );
  }

  // DEFAULT HOME LANDING PAGE VIEW (Public Website & Awareness)
  return (
    <div
      id="welmed-landing-root"
      className={`min-h-screen ${getBgThemeClass()} text-[#2B2320] font-sans antialiased selection:bg-[#8B2020]/20 selection:text-[#8B2020] relative transition-colors duration-700`}
    >
      {/* Subtle organic background noise texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.035] mix-blend-overlay z-0 bg-[radial-gradient(#2B2320_1.5px,transparent_1.5px)] [background-size:20px_20px]" />

      {/* Dynamic Botanical Tree Silhouette */}
      <AmbientTreeSilhouette palette={currentPalette} />

      {/* 2D Interactive Physics Playground Canvas */}
      <PhysicsCanvas key={burstTriggerKey} palette={currentPalette} interactive={true} />

      {/* Organic floating leaf ambient effect */}
      <AmbientLeafDecorations />

      {/* Main Navigation Bar with Hamburger Menu Trigger */}
      <Navbar
        onOpenPrivacyPolicy={() => navigateTo("privacy")}
        onOpenSecurityCode={() => navigateTo("provider-portal")}
        onOpenProviderGenerator={() => navigateTo("provider-portal")}
        onOpenPatientApp={() => navigateTo("patient-app")}
        onNavigateDownload={() => navigateTo("download")}
      />

      {/* Page Sections in Exact Order */}
      <main id="main-content" className="relative z-10">
        {/* A. Hero Section */}
        <HeroSection
          onOpenDoctorPortal={() => navigateTo("provider-portal")}
          onOpenPatientApp={() => navigateTo("patient-app")}
          onNavigateDownload={() => navigateTo("download")}
        />

        {/* D. Why It's Different (Trust, privacy & mission) */}
        <TrustSection />

        {/* E. What It Remembers For You (Feature benefit highlights) */}
        <FeaturesSection />

        {/* F. Download (iOS/Android placeholders & QR Code) */}
        <DownloadSection onNavigateDownload={() => navigateTo("download")} />
      </main>

      {/* G. Closing Mission Restatement & Footer */}
      <ClosingSection
        onOpenPrivacyPolicy={() => navigateTo("privacy")}
        onOpenSecurityCode={() => navigateTo("provider-portal")}
        onOpenProviderGenerator={() => navigateTo("provider-portal")}
        onOpenPatientApp={() => navigateTo("patient-app")}
        onNavigateDownload={() => navigateTo("download")}
      />

      {/* Offline Status Connectivity Banner */}
      <OfflineIndicator />
    </div>
  );
}
