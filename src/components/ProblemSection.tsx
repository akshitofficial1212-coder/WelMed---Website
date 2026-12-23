import React from "react";
import { CalendarClock, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

export const ProblemSection: React.FC = () => {
  const cards = [
    {
      icon: null,
      title: "Pills that look identical",
      description: "When prescriptions change, generic bottles arrive with identical round white tablets. It’s too easy to second-guess whether you took the morning or evening pill.",
    },
    {
      icon: CalendarClock,
      title: "Symptoms lost in the fog",
      description: "You felt dizzy on a Tuesday three weeks ago, or had an upset stomach when starting a new dose. By the time of the appointment, the detail is gone.",
    },
    {
      icon: HeartHandshake,
      title: "Caregiver anxiety",
      description: "Adult children worried about their aging parents often feel helpless from across town, wondering if medications were taken safely without having to nag.",
    },
  ];

  return (
    <section
      id="problem"
      className="py-20 md:py-28 bg-[#FAF2DD]/50 border-y border-[#2B2320]/8 relative overflow-hidden"
    >
      {/* Soft background shape */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#E8EFE9]/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#8B2020] font-bold">
            WHY IT EXISTS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2320] tracking-tight leading-tight">
            The hardest part of taking care of health happens at home.
          </h2>
          <p className="text-base sm:text-lg text-[#2B2320]/80 leading-relaxed">
            In the 15 minutes you spend with a doctor, they ask what happened over the last three months. But real life doesn't come with an automatic memory.
          </p>
        </motion.div>

        {/* 3 Human Story Friction Cards with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#FCFAF5] rounded-3xl p-6 sm:p-8 border border-[#2B2320]/10 shadow-sm space-y-4 hover:border-[#8B2020]/30 hover:shadow-md transition-all duration-300"
              >
                {Icon && (
                  <div className="w-12 h-12 rounded-2xl bg-[#8B2020]/10 border border-[#8B2020]/15 flex items-center justify-center text-[#8B2020]">
                    <Icon className="w-6 h-6" />
                  </div>
                )}
                <h3 className="font-serif text-xl font-bold text-[#2B2320]">
                  {card.title}
                </h3>
                <p className="text-sm text-[#2B2320]/75 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* The Heartfelt Mission Statement Callout with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 bg-[#8B2020] text-[#FAF7F2] rounded-3xl p-8 sm:p-10 shadow-lg relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="max-w-3xl space-y-3 relative z-10">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FAF7F2]/75 font-semibold">
              Our Core Purpose
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FAF7F2] leading-snug">
              WelMed was created so nobody has to hold a complex health routine in their head alone.
            </h3>
            <p className="text-sm sm:text-base text-[#FAF7F2]/90 leading-relaxed font-light pt-1">
              It’s not just an alarm clock. It’s an empathetic, private clinical memory that gives patients clarity and families peace of mind.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
