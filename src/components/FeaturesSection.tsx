import React from "react";
import { motion } from "motion/react";

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-[#FAF2DD]/30 border-t border-[#2B2320]/8">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#8B2020] font-bold">
            WHAT IT REMEMBERS FOR YOU
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2320] tracking-tight">
            Designed for genuine peace of mind.
          </h2>
          <p className="text-base sm:text-lg text-[#2B2320]/80 leading-relaxed">
            Every feature in WelMed exists to take a burden off your shoulders, not to create more screen time.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
