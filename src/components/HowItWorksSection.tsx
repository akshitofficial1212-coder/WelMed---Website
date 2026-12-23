import React from "react";
import { Eye, BellRing, HeartHandshake, FileCheck2, CheckCircle2, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "Match what you're holding",
      description: "Pick your pill by its real appearance—shape, color, and size. You'll never have to guess which generic tablet is inside which bottle again.",
      highlight: "Visual Medicine Library",
      icon: Eye,
      visual: (
        <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#2B2320]/10 space-y-2">
          <div className="text-[11px] font-mono text-[#2B2320]/60 uppercase tracking-wider">
            Visual Pill Matcher
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#8B2020]/15 flex items-center justify-center shrink-0">
              <div className="w-5 h-2.5 rounded-full bg-[#8B2020] border border-white" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#2B2320]">Oval Red Capsule</div>
              <div className="text-[11px] text-[#2B2320]/70">Matched to Morning Dose</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "02",
      title: "Get reminded without internet",
      description: "WelMed rings reliably right on schedule. It doesn't need WiFi, cellular data, or cloud syncing to keep your routine on track.",
      highlight: "100% Offline Alarm",
      icon: BellRing,
      visual: (
        <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#2B2320]/10 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#2B2320]/60 uppercase">
            <span>Local Device Alarm</span>
            <span className="text-[#4A6B53] font-bold">● Offline Active</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2B2320]">
            <BellRing className="w-4 h-4 text-[#8B2020]" />
            <span>8:00 AM • Morning Dose Ready</span>
          </div>
        </div>
      ),
    },
    {
      step: "03",
      title: "Log how you feel in 5 seconds",
      description: "A gentle check-in after each dose asks how your energy, mood, or stomach feel. Capture symptoms the moment they happen instead of trying to recall them weeks later.",
      highlight: "Gentle Check-ins",
      icon: Sparkles,
      visual: (
        <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#2B2320]/10 space-y-2">
          <div className="text-[11px] font-mono text-[#2B2320]/60 uppercase tracking-wider">
            Quick Feeling Log
          </div>
          <div className="flex gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-[#E8EFE9] text-[#2B4B34] text-[11px] font-semibold">
              😊 Energetic
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#FAF2DD] text-[#7A5A1B] text-[11px] font-semibold">
              💧 Mild Thirst
            </span>
          </div>
        </div>
      ),
    },
    {
      step: "04",
      title: "Walk in with everything remembered",
      description: "When you sit down with your doctor, open WelMed to show an honest, organized timeline of what was taken, what was missed, and any side effects.",
      highlight: "Clinical Clarity",
      icon: FileCheck2,
      visual: (
        <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#2B2320]/10 space-y-2">
          <div className="text-[11px] font-mono text-[#2B2320]/60 uppercase tracking-wider">
            Doctor Visit Summary
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#2B2320] font-medium">94% Routine Consistency</span>
            <span className="text-[#4A6B53] font-bold">2 Notes Logged</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-[#FAF7F2] relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#8B2020] font-bold">
            HOW IT WORKS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2320] tracking-tight">
            Four simple steps. Zero guesswork.
          </h2>
          <p className="text-base sm:text-lg text-[#2B2320]/80 leading-relaxed">
            Designed so that anyone—regardless of age or technical comfort—can feel completely confident and in control of their daily health.
          </p>
        </motion.div>

        {/* 4 Steps Grid with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#FCFAF5] rounded-3xl p-7 sm:p-9 border border-[#2B2320]/10 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Step Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#8B2020]/10 text-[#8B2020]">
                      STEP {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-[#E8EFE9] text-[#2B4B34] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-2xl font-bold text-[#2B2320]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#2B2320]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Tactile Mini Visual Preview */}
                <div className="pt-2">
                  {item.visual}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Safety Angle Callout Banner with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#E8EFE9] border border-[#4A6B53]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#2B4B34] font-bold text-sm font-mono uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-[#4A6B53]" />
              <span>Elderly-Safety First</span>
            </div>
            <p className="text-sm sm:text-base text-[#2B4B34] font-normal leading-relaxed">
              Large fonts, high-contrast buttons, and visual pill matching ensure that anyone can verify their medicine without straining their eyes.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2B4B34] text-[#FAF7F2] text-xs font-semibold hover:bg-[#1E3725] transition-colors"
            >
              Explore Features
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
