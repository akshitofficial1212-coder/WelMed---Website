import React, { useState, useEffect } from "react";
import { BrandLogo } from "./BrandLogo";
import { ArrowDown, Menu, Stethoscope } from "lucide-react";
import { HamburgerMenu } from "./HamburgerMenu";
import { useDownloadLink } from "../config/downloadConfig";

interface NavbarProps {
  onOpenPrivacyPolicy?: () => void;
  onOpenSecurityCode?: () => void;
  onOpenProviderGenerator?: () => void;
  onOpenPatientApp?: () => void;
  onNavigateDownload?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPrivacyPolicy,
  onOpenProviderGenerator,
  onOpenPatientApp,
  onNavigateDownload,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hamburgerOpen, setHamburgerOpen] = useState(false);
  const downloadUrl = useDownloadLink();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setHamburgerOpen(false);
    if (href === "#top" || href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavigateHome = () => {
    setHamburgerOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF7F2]/92 backdrop-blur-md shadow-xs border-b border-[#2B2320]/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo & Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleScrollTo(e, "#top")}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2020] rounded-xl"
            aria-label="WelMed Home"
          >
            <BrandLogo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {/* Direct Google Drive Download Link */}
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#2B2320]/80 hover:text-[#922B20] transition-colors"
              title="Download WelMed directly from Google Drive"
            >
              Download App <span className="text-[10px] text-[#922B20] font-mono">v1.0.0</span>
            </a>

            {/* Direct quick link for Doctor Portal */}
            <button
              onClick={onOpenProviderGenerator}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B2020] hover:text-[#721818] bg-[#8B2020]/10 hover:bg-[#8B2020]/15 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Doctor Portal</span>
            </button>
          </nav>

          {/* Action Buttons & Hamburger Menu Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Direct Download Button */}
            <a
              id="navbar-download-button"
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4.5 sm:py-2.5 rounded-full bg-[#8B2020] text-[#FAF7F2] text-xs sm:text-sm font-semibold hover:bg-[#721818] transition-all duration-200 shadow-xs hover:shadow active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2020]"
              title="Download WelMed directly from Google Drive"
            >
              <span>Download App</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            {/* Universal Hamburger Menu Toggle Button */}
            <button
              id="hamburger-menu-toggle"
              onClick={() => setHamburgerOpen(true)}
              className="p-2 sm:p-2.5 rounded-2xl bg-white/90 border border-[#2B2320]/15 text-[#2B2320] hover:text-[#8B2020] hover:border-[#8B2020]/40 hover:bg-[#FAF2DD]/40 shadow-xs active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2020] cursor-pointer flex items-center justify-center"
              aria-label="Open navigation menu"
              aria-expanded={hamburgerOpen}
            >
              <Menu className="w-5 h-5 text-[#8B2020]" />
            </button>
          </div>
        </div>
      </header>

      {/* Hamburger Slide-Over Drawer */}
      <HamburgerMenu
        isOpen={hamburgerOpen}
        onClose={() => setHamburgerOpen(false)}
        onNavigateHome={handleNavigateHome}
        onNavigateDownload={onNavigateDownload}
        onOpenPrivacyPolicy={() => {
          if (onOpenPrivacyPolicy) onOpenPrivacyPolicy();
        }}
        onOpenProviderGenerator={() => {
          if (onOpenProviderGenerator) onOpenProviderGenerator();
        }}
      />
    </>
  );
};
