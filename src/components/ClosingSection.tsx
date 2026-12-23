import React from "react";
import { BrandLogo } from "./BrandLogo";
import { ArrowUp, ShieldCheck, Stethoscope, Smartphone } from "lucide-react";

interface ClosingSectionProps {
  onOpenPrivacyPolicy?: () => void;
  onOpenSecurityCode?: () => void;
  onOpenProviderGenerator?: () => void;
  onOpenPatientApp?: () => void;
  onNavigateDownload?: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onOpenPrivacyPolicy,
  onOpenProviderGenerator,
  onOpenPatientApp,
  onNavigateDownload,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FAF2DD]/40 border-t border-[#2B2320]/10 pt-12 pb-12 relative overflow-hidden">
      {/* Soft atmospheric glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#E8EFE9]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 space-y-8">
        {/* Navigation & Brand Line */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-xs text-[#2B2320]/70">
          {/* Brand */}
          <div className="flex items-center gap-4 text-center sm:text-left">
            <BrandLogo size="sm" />
          </div>

          {/* Navigation Anchors */}
          <nav className="flex items-center flex-wrap justify-center gap-4 sm:gap-6 font-medium text-[#2B2320]/80">
            <a href="#why-welmed" className="hover:text-[#8B2020] transition-colors">
              Why WelMed
            </a>
            <a href="#features" className="hover:text-[#8B2020] transition-colors">
              Features
            </a>
            <button
              onClick={onOpenPrivacyPolicy}
              className="hover:text-[#2D5A34] transition-colors cursor-pointer flex items-center gap-1 font-semibold"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#2D5A34]" />
              <span>Privacy Policy</span>
            </button>
            <button
              onClick={onOpenProviderGenerator}
              className="text-[#8B2020] hover:underline transition-colors cursor-pointer font-semibold flex items-center gap-1 bg-[#FAF2DD] px-2.5 py-1 rounded-full border border-[#8B2020]/20"
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Doctor Portal</span>
            </button>
            {onOpenPatientApp && (
              <button
                onClick={onOpenPatientApp}
                className="hover:text-[#2D5A34] transition-colors cursor-pointer flex items-center gap-1 font-semibold"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#2D5A34]" />
                <span>Patient App</span>
              </button>
            )}
            <a
              href="/download"
              onClick={(e) => {
                if (onNavigateDownload) {
                  e.preventDefault();
                  onNavigateDownload();
                }
              }}
              className="hover:text-[#8B2020] transition-colors"
            >
              Download App
            </a>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#8B2020] hover:underline ml-2 cursor-pointer"
              aria-label="Scroll to top of page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>

        {/* Privacy Note & Copyright */}
        <div className="text-center text-[11px] text-[#2B2320]/50 space-y-2 pt-2 border-t border-[#2B2320]/5">
          <p>
            WelMed is designed for personal patient peace of mind. All health logs remain strictly local to your physical device.
          </p>
          <p>© {new Date().getFullYear()} WelMed. Free, public-access health companion.</p>
        </div>
      </div>
    </footer>
  );
};
