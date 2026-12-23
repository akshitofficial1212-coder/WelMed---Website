import React from "react";
import { WelMedIcon } from "./WelMedIcon";
import { motion } from "motion/react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { useDownloadLink } from "../config/downloadConfig";

interface DownloadSectionProps {
  onNavigateDownload?: () => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({ onNavigateDownload }) => {
  const downloadUrl = useDownloadLink();

  return (
    <section id="download" className="py-20 md:py-32 bg-[#FAF7F2] relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Main Download Card with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#FCFAF5] rounded-3xl p-8 sm:p-12 md:p-16 border border-[#2B2320]/10 shadow-xl shadow-[#2B2320]/5 relative overflow-hidden"
        >
          {/* Subtle Organic Background Blob */}
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#8B2020]/5 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#E8EFE9]/60 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content: Pitch & Store Badges */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2320] tracking-tight">
                Free. Private. Ready whenever you are.
              </h2>

              <p className="text-base sm:text-lg text-[#2B2320]/80 leading-relaxed max-w-xl">
                Start tracking your daily medicine with total peace of mind. No account creation, no subscriptions, and zero internet required.
              </p>

              {/* Reassurance Checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2B2320]/80 font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#E8EFE9] text-[#2B4B34] flex items-center justify-center font-bold text-xs shrink-0">
                    ✓
                  </span>
                  <span>No Account Needed</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2B2320]/80 font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#E8EFE9] text-[#2B4B34] flex items-center justify-center font-bold text-xs shrink-0">
                    ✓
                  </span>
                  <span>100% Free Forever</span>
                </div>
              </div>

              {/* App Store & Direct Google Drive Release Cards */}
              <div className="pt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono text-[#2B2320]/60 uppercase tracking-wider">
                    Official Mobile Releases
                  </div>
                  <span className="text-xs font-semibold text-[#8B2020]">
                    v1.0.0 Available on Google Drive
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Android Google Drive Download Card */}
                  <a
                    id="section-download-button"
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-4 rounded-2xl bg-[#922B20] text-white flex items-center gap-3.5 shadow-md hover:bg-[#782218] transition-all group cursor-pointer"
                    title="Download WelMed from Google Drive"
                  >
                    <div className="w-8 h-8 flex items-center justify-center shrink-0">
                      {/* Android Vector Logo */}
                      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5898 8.4116 13.8488 8.12 12 8.12c-1.8488 0-3.5898.2916-5.1368.8297L4.8409 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
                      </svg>
                    </div>
                    <div className="leading-tight">
                      <div className="text-[10px] text-white/80 uppercase tracking-wide">
                        Google Drive Package
                      </div>
                      <div className="text-base font-semibold tracking-tight flex items-center gap-1.5">
                        <span>Download for Android</span>
                        <ExternalLink className="w-3.5 h-3.5 text-white/80" />
                      </div>
                    </div>
                    <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/20 text-white font-medium">
                      Google Drive
                    </span>
                  </a>

                  {/* iOS App Store Badge Placeholder */}
                  <div className="flex-1 p-4 rounded-2xl bg-[#2B2320]/80 text-white flex items-center gap-3.5 shadow-sm relative group cursor-default">
                    <div className="w-8 h-8 flex items-center justify-center shrink-0">
                      {/* Apple Vector Logo */}
                      <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.67-1.09 1.74-.96 2.77 1.01.08 2.08-.52 2.69-1.27z" />
                      </svg>
                    </div>
                    <div className="leading-tight">
                      <div className="text-[10px] text-white/70 uppercase tracking-wide">
                        Download on the
                      </div>
                      <div className="text-base font-semibold tracking-tight">
                        App Store
                      </div>
                    </div>
                    <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/20 text-white font-medium">
                      Coming Soon
                    </span>
                  </div>
                </div>

                {/* Sideloading note & direct guide link */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#2B2320]/70">
                  <span>Requires Android 6.0+ · No account needed</span>
                  <a
                    href="/download"
                    onClick={(e) => {
                      if (onNavigateDownload) {
                        e.preventDefault();
                        onNavigateDownload();
                      }
                    }}
                    className="font-semibold text-[#922B20] hover:underline"
                  >
                    View Download Page & Instructions &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Right Content: QR Code */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-[#FAF7F2] p-8 rounded-3xl border border-[#2B2320]/10 shadow-sm text-center space-y-4 max-w-xs w-full">
                <div className="font-mono text-xs uppercase tracking-widest text-[#2B2320]/60">
                  Scan to Open on Phone
                </div>

                {/* Styled Vector QR Code Display */}
                <div className="w-48 h-48 mx-auto p-3 bg-white rounded-2xl border border-[#2B2320]/10 shadow-inner flex items-center justify-center relative">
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
                    <rect x="44" y="44" width="12" height="12" fill="#8B2020" rx="2" />
                    <rect x="62" y="42" width="8" height="6" fill="currentColor" />
                    <rect x="78" y="42" width="10" height="6" fill="currentColor" />
                    <rect x="42" y="62" width="6" height="14" fill="currentColor" />
                    <rect x="54" y="62" width="14" height="6" fill="currentColor" />
                    <rect x="74" y="62" width="14" height="6" fill="currentColor" />
                    <rect x="42" y="82" width="14" height="6" fill="currentColor" />
                    <rect x="64" y="74" width="8" height="14" fill="currentColor" />
                  </svg>

                  <div className="absolute inset-0 m-auto w-10 h-10 rounded-xl bg-white border border-[#2B2320]/20 shadow-md flex items-center justify-center p-1.5 overflow-hidden">
                    <WelMedIcon className="w-full h-full text-black" color="#000000" />
                  </div>
                </div>

                <p className="text-xs text-[#2B2320]/75 leading-normal">
                  Point your phone's camera here to open the download page.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
