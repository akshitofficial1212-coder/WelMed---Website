import React from "react";
import { AestheticPalette } from "./AmbientController";

interface AmbientTreeSilhouetteProps {
  palette: AestheticPalette;
}

export const AmbientTreeSilhouette: React.FC<AmbientTreeSilhouetteProps> = ({ palette }) => {
  const getTreeColor = () => {
    switch (palette) {
      case "matcha":
        return "text-[#4A6B53]/10";
      case "saffron":
        return "text-[#D97706]/10";
      case "indigo":
        return "text-[#3B82F6]/10";
      case "terracotta":
      default:
        return "text-[#8B2020]/8";
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Delicate Atmospheric Botanical Tree Silhouette */}
      <svg
        className={`absolute bottom-0 right-0 w-[550px] h-[750px] md:w-[750px] md:h-[950px] ${getTreeColor()} transition-colors duration-700 opacity-75 mix-blend-multiply`}
        viewBox="0 0 400 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main Trunk */}
        <path
          d="M 380 600 C 370 480 340 380 310 280 C 290 200 270 140 240 70"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Primary Branches */}
        <path
          d="M 330 350 C 270 320 220 310 160 320 C 130 325 100 340 70 360"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 300 250 C 250 200 190 190 130 180 C 90 175 60 190 30 210"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 270 180 C 230 130 180 100 120 80"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Secondary Delicate Twigs */}
        <path
          d="M 210 315 C 190 280 170 260 140 250"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 180 185 C 160 150 140 130 110 120"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Soft Organic Leaf Clusters */}
        <circle cx="65" cy="360" r="18" fill="currentColor" fillOpacity="0.4" />
        <circle cx="120" cy="325" r="24" fill="currentColor" fillOpacity="0.3" />
        <circle cx="150" cy="245" r="20" fill="currentColor" fillOpacity="0.35" />
        <circle cx="30" cy="210" r="16" fill="currentColor" fillOpacity="0.4" />
        <circle cx="110" cy="80" r="22" fill="currentColor" fillOpacity="0.35" />
        <circle cx="230" cy="65" r="25" fill="currentColor" fillOpacity="0.3" />
      </svg>
    </div>
  );
};
