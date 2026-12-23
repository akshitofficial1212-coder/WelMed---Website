import React, { useState } from "react";
import { Volume2, VolumeX, Palette } from "lucide-react";
import { audioManager } from "../audio";

export type AestheticPalette = "terracotta" | "matcha" | "saffron" | "indigo";

interface AmbientControllerProps {
  currentPalette: AestheticPalette;
  onPaletteChange: (palette: AestheticPalette) => void;
  onSpawnBurst: () => void;
}

export const AmbientController: React.FC<AmbientControllerProps> = ({
  currentPalette,
  onPaletteChange,
  onSpawnBurst,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showPaletteMenu, setShowPaletteMenu] = useState(false);

  const toggleSound = () => {
    const active = audioManager.toggleMute();
    setIsPlayingAudio(active);
  };

  const handlePaletteSelect = (pal: AestheticPalette) => {
    onPaletteChange(pal);
    audioManager.setPalette(pal);
    audioManager.playChime(undefined, 0.9);
    setShowPaletteMenu(false);
  };

  const palettes: { id: AestheticPalette; label: string; color: string }[] = [
    { id: "terracotta", label: "Botanical Terracotta", color: "#8B2020" },
    { id: "matcha", label: "Earthy Matcha", color: "#4A6B53" },
    { id: "saffron", label: "Saffron Loom", color: "#D97706" },
    { id: "indigo", label: "Indigo Punk", color: "#3B82F6" },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#FAF7F2]/90 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#2B2320]/15 shadow-lg shadow-[#2B2320]/10">
      
      {/* Generative Music Synthesizer Toggle */}
      <button
        onClick={toggleSound}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
          isPlayingAudio
            ? "bg-[#8B2020] text-[#FAF7F2] shadow-sm"
            : "bg-[#2B2320]/5 text-[#2B2320] hover:bg-[#2B2320]/10"
        }`}
        title={isPlayingAudio ? "Mute Generative Ambient Chimes" : "Play Generative Ambient Music"}
      >
        {isPlayingAudio ? (
          <>
            <Volume2 className="w-3.5 h-3.5 animate-pulse" />
            <span className="font-mono text-[11px] tracking-tight">Audio On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#2B2320]/60" />
            <span className="font-mono text-[11px] text-[#2B2320]/75">Music</span>
          </>
        )}
      </button>

      {/* Physics Particle Burst Spawner */}
      <button
        onClick={onSpawnBurst}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2B2320]/5 hover:bg-[#2B2320]/10 text-[#2B2320] text-xs font-medium transition-colors cursor-pointer"
        title="Spawn interactive leaves & petals"
      >
        <span className="font-mono text-[11px]">Spawn</span>
      </button>

      {/* Theme Palette Switcher */}
      <div className="relative">
        <button
          onClick={() => setShowPaletteMenu(!showPaletteMenu)}
          className="p-1.5 rounded-full bg-[#2B2320]/5 hover:bg-[#2B2320]/10 text-[#2B2320] transition-colors cursor-pointer flex items-center justify-center"
          title="Change Atmospheric Palette"
        >
          <Palette className="w-3.5 h-3.5 text-[#2B2320]/80" />
        </button>

        {showPaletteMenu && (
          <div className="absolute bottom-11 right-0 bg-[#FCFAF5] border border-[#2B2320]/15 rounded-2xl p-2 shadow-xl min-w-[170px] space-y-1 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-2 py-1 text-[10px] font-mono text-[#2B2320]/60 uppercase tracking-wider">
              Atmospheric Theme
            </div>
            {palettes.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePaletteSelect(p.id)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-left transition-colors cursor-pointer ${
                  currentPalette === p.id
                    ? "bg-[#2B2320]/10 text-[#2B2320] font-bold"
                    : "text-[#2B2320]/80 hover:bg-[#2B2320]/5"
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-white shadow-xs shrink-0"
                  style={{ backgroundColor: p.color }}
                />
                <span className="truncate">{p.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
