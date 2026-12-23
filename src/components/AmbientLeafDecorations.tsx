import React from "react";
import { motion } from "motion/react";

export const AmbientLeafDecorations: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top Right Floating Leaf */}
      <motion.div
        className="absolute top-[12%] right-[4%] w-24 h-24 text-[#8B2020]/8"
        animate={{
          y: [0, -18, 0],
          x: [0, 8, 0],
          rotate: [0, 6, -3, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path
            d="M50 90 C50 90 85 75 85 45 C85 15 50 10 50 10 C50 10 15 15 15 45 C15 75 50 90 50 90 Z"
            fill="currentColor"
            fillOpacity="0.4"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M50 90 V10" stroke="currentColor" strokeWidth="2" />
          <path d="M50 50 C62 42 74 42 80 45" stroke="currentColor" strokeWidth="1.5" />
          <path d="M50 68 C60 62 70 62 76 64" stroke="currentColor" strokeWidth="1.5" />
          <path d="M50 32 C38 25 26 25 20 28" stroke="currentColor" strokeWidth="1.5" />
          <path d="M50 55 C40 50 30 50 24 53" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Middle Left Floating Botanical Sprout */}
      <motion.div
        className="absolute top-[38%] left-[2%] w-28 h-28 text-[#4A6B53]/8"
        animate={{
          y: [0, 22, 0],
          x: [0, 10, 0],
          rotate: [-5, 5, -5],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path
            d="M48 88 C48 88 80 70 80 40 C80 18 48 12 48 12 C48 12 16 18 16 40 C16 70 48 88 48 88 Z"
            fill="currentColor"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M48 88 V12" stroke="currentColor" strokeWidth="2" />
          <path d="M48 48 C58 40 68 40 75 42" stroke="currentColor" strokeWidth="1.5" />
          <path d="M48 30 C38 24 28 24 21 26" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Center Right Mid-Page Leaf */}
      <motion.div
        className="absolute top-[62%] right-[2%] w-32 h-32 text-[#8B2020]/7"
        animate={{
          y: [0, -20, 0],
          x: [0, -8, 0],
          rotate: [12, -4, 12],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path
            d="M50 92 C50 92 88 75 88 42 C88 12 50 8 50 8 C50 8 12 12 12 42 C12 75 50 92 50 92 Z"
            fill="currentColor"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M50 92 V8" stroke="currentColor" strokeWidth="2" />
          <path d="M50 52 C64 43 76 43 82 46" stroke="currentColor" strokeWidth="1.5" />
          <path d="M50 34 C36 26 24 26 18 29" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Bottom Left Floating Leaf */}
      <motion.div
        className="absolute top-[82%] left-[4%] w-24 h-24 text-[#4A6B53]/8"
        animate={{
          y: [0, 16, 0],
          x: [0, -6, 0],
          rotate: [-10, 2, -10],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <path
            d="M50 88 C50 88 82 72 82 42 C82 16 50 12 50 12 C50 12 18 16 18 42 C18 72 50 88 50 88 Z"
            fill="currentColor"
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M50 88 V12" stroke="currentColor" strokeWidth="2" />
          <path d="M50 50 C60 42 70 42 76 45" stroke="currentColor" strokeWidth="1.5" />
          <path d="M50 32 C40 26 30 26 24 28" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.div>
    </div>
  );
};
