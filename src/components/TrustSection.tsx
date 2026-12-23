import React from "react";
import { motion } from "motion/react";

export const TrustSection: React.FC = () => {
  return (
    <section id="why-welmed" className="py-20 md:py-28 bg-[#FCFAF5] border-t border-[#2B2320]/8 relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          {/* Simple Informational Chip */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#FAF2DD] border border-[#2B2320]/15 text-xs sm:text-sm text-[#2B2320]/85 font-medium shadow-2xs">
            <span>Get security code from your doctor for personalized insights, if not use the app to track your medicine intakes</span>
          </div>

          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#8B2020] font-bold">
              WHY IT'S DIFFERENT
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#2B2320] tracking-tight">
            Built on trust, not subscriptions.
          </h2>
          <p className="text-base sm:text-lg text-[#2B2320]/80 leading-relaxed">
            Most modern health apps require high-speed internet, monthly subscription fees, and your personal data. WelMed is intentionally designed the opposite way.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
