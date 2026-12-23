import React from "react";
import { WelMedIcon } from "./WelMedIcon";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = "md",
  showWordmark = true,
  className = "",
}) => {
  const iconSizes = {
    sm: "w-8 h-8 p-1",
    md: "w-10 h-10 p-1.5",
    lg: "w-13 h-13 p-2",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Exact Vector Logo Emblem */}
      <div
        className={`${iconSizes[size]} rounded-2xl bg-white border border-[#2B2320]/15 flex items-center justify-center shadow-xs text-[#000000] transition-transform duration-300 hover:scale-105 shrink-0 overflow-hidden`}
        aria-hidden="true"
      >
        <WelMedIcon className="w-full h-full text-black" color="#000000" />
      </div>

      {showWordmark && (
        <span className={`font-serif font-bold tracking-tight text-[#2B2320] ${textSizes[size]}`}>
          Wel<span className="text-[#8B2020]">Med</span>
        </span>
      )}
    </div>
  );
};
