import React from "react";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { WifiOff, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-full bg-[#2B2320] text-[#FAF7F2] px-4 py-2 text-xs font-medium shadow-xl border border-[#FAF7F2]/10"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B2020] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B2020]" />
          </span>
          <WifiOff className="w-3.5 h-3.5 text-[#FAF7F2]/80" />
          <span>Offline Mode Active</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
