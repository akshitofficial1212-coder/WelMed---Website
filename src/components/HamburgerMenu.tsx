import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  X,
  ArrowRight,
  Download,
  Stethoscope,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useDownloadLink } from "../config/downloadConfig";

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPrivacyPolicy: () => void;
  onOpenProviderGenerator: () => void;
  onNavigateHome: () => void;
  onNavigateDownload?: () => void;
}

export const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  isOpen,
  onClose,
  onOpenPrivacyPolicy,
  onOpenProviderGenerator,
  onNavigateHome,
  onNavigateDownload,
}) => {
  const downloadUrl = useDownloadLink();
  const navSections = [
    { label: "Why WelMed", href: "#why-welmed", desc: "Trust, zero-cloud & mission" },
    { label: "Features", href: "#features", desc: "Polypharmacy & symptom memory" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="welmed-hamburger-drawer-root"
          className="fixed inset-0 z-50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="WelMed Navigation Menu"
        >
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2B2320]/60 backdrop-blur-sm"
          />

          {/* Slide-over Drawer Panel */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="w-screen max-w-md bg-[#FAF7F2] border-l border-[#2B2320]/15 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#2B2320]/10 bg-[#FAF2DD]/50 flex items-center justify-between">
                <div onClick={onNavigateHome} className="cursor-pointer">
                  <BrandLogo size="md" />
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-[#2B2320]/70 hover:text-[#2B2320] hover:bg-[#2B2320]/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2020]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Body Links */}
              <div className="p-6 space-y-6 flex-1 overflow-y-auto text-[#2B2320]">
                {/* PORTAL & PRIVACY ACTIONS */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono font-bold text-[#8B2020] uppercase tracking-wider px-1">
                    Portals & Policies
                  </div>

                  {/* Doctor Portal */}
                  <button
                    onClick={() => {
                      onOpenProviderGenerator();
                      onClose();
                    }}
                    className="w-full text-left p-3.5 rounded-2xl bg-white border border-[#2B2320]/10 hover:border-[#8B2020]/40 hover:bg-[#FAF2DD]/40 transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#8B2020] text-[#FAF7F2] flex items-center justify-center">
                        <Stethoscope className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#2B2320] group-hover:text-[#8B2020] transition-colors">
                          Doctor Log In
                        </div>
                        <div className="text-xs text-[#2B2320]/60 font-light">
                          Provider Sign In • Codes & Insights
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#2B2320]/30 group-hover:text-[#8B2020] group-hover:translate-x-0.5 transition-all" />
                  </button>

                  {/* Privacy Policy */}
                  <button
                    onClick={() => {
                      onOpenPrivacyPolicy();
                      onClose();
                    }}
                    className="w-full text-left p-3.5 rounded-2xl bg-white border border-[#2B2320]/10 hover:border-[#8B2020]/40 hover:bg-[#E8EFE9]/40 transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#2D5A34]/10 text-[#2D5A34] flex items-center justify-center group-hover:bg-[#2D5A34] group-hover:text-[#FAF7F2] transition-colors">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#2B2320] group-hover:text-[#2D5A34] transition-colors">
                          Privacy Policy
                        </div>
                        <div className="text-xs text-[#2B2320]/60 font-light">
                          100% Offline-First • Zero Cloud Telemetry
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#2B2320]/30 group-hover:text-[#2D5A34] group-hover:translate-x-0.5 transition-all" />
                  </button>
                </div>

                {/* SECTION NAVIGATION */}
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-mono font-bold text-[#2B2320]/50 uppercase tracking-wider px-1">
                    Explore Website Sections
                  </div>
                  <nav className="flex flex-col space-y-1">
                    {navSections.map((sec) => (
                      <a
                        key={sec.href}
                        href={sec.href}
                        onClick={(e) => handleLinkClick(e, sec.href)}
                        className="p-2.5 rounded-xl hover:bg-white/80 hover:text-[#8B2020] transition-colors flex items-center justify-between group text-sm font-medium text-[#2B2320]/80"
                      >
                        <div className="space-y-0.5">
                          <div>{sec.label}</div>
                          <div className="text-[11px] text-[#2B2320]/50 font-light">{sec.desc}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#2B2320]/30 group-hover:text-[#8B2020] group-hover:translate-x-0.5 transition-all" />
                      </a>
                    ))}
                  </nav>
                </div>

                {/* DOWNLOAD CALL TO ACTION */}
                <div className="pt-2">
                  <a
                    id="drawer-download-button"
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#8B2020] text-[#FAF7F2] font-semibold text-sm text-center hover:bg-[#721818] transition-colors shadow-sm"
                    title="Download WelMed from Google Drive"
                  >
                    <span>Download App (v1.0.0)</span>
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
