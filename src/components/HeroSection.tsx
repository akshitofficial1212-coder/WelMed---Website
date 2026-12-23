import React from "react";
import { ArrowDown, ShieldCheck, WifiOff, Heart } from "lucide-react";
import { motion } from "motion/react";
import { useDownloadLink } from "../config/downloadConfig";

interface HeroSectionProps {
  onOpenDoctorPortal?: () => void;
  onOpenPatientApp?: () => void;
  onNavigateDownload?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateDownload,
}) => {
  const downloadUrl = useDownloadLink();
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden"
    >
      {/* Soft organic atmospheric blobs */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-[#E8EFE9]/70 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-48 right-[-100px] w-[450px] h-[450px] bg-[#8B2020]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-[-80px] w-[400px] h-[400px] bg-[#FAF2DD]/80 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Centered Hero Pitch & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          {/* Confident, calm headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#2B2320] leading-[1.14] max-w-3xl mx-auto"
          >
            What happens between doctor visits shouldn't be left to memory.
          </motion.h1>

          {/* Plain-language supporting sentence */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl text-[#2B2320]/80 leading-relaxed font-normal max-w-2xl mx-auto"
          >
            Wel<span className="text-[#8B2020] font-semibold">Med</span> is a free, offline-first companion that quietly remembers your medicines, notes how you feel, and keeps every detail ready for your next appointment.
          </motion.p>

          {/* Primary CTAs with Direct Google Drive Download */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
          >
            <a
              id="hero-download-button"
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#8B2020] text-[#FAF7F2] font-semibold text-base shadow-sm hover:bg-[#721818] hover:shadow-md transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B2020] focus-visible:ring-offset-2"
              title="Download WelMed from Google Drive"
            >
              <span>Download App (v1.0.0)</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#why-welmed"
              onClick={(e) => handleScrollTo(e, "#why-welmed")}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white border border-[#2B2320]/15 text-[#2B2320] font-semibold text-sm hover:bg-[#FAF2DD] transition-all duration-200 active:scale-95"
            >
              <span>Learn How It Works</span>
            </a>
          </motion.div>

          {/* 3 Core Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="pt-8 border-t border-[#2B2320]/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-[#2B2320]/75 font-medium"
          >
            <div className="flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-[#8B2020] shrink-0" />
              <span>100% Offline-Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#8B2020] shrink-0" />
              <span>Private on Device</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#8B2020] shrink-0" />
              <span>Completely Free</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
