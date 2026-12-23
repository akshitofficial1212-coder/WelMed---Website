import React, { useState, useEffect } from "react";
import { ShieldAlert, Clock, Lock, RefreshCw, AlertTriangle } from "lucide-react";

interface RateLimitWarningBannerProps {
  isRateLimited?: boolean;
  onRetry?: () => void;
  lockoutDurationSeconds?: number;
}

export const RateLimitWarningBanner: React.FC<RateLimitWarningBannerProps> = ({
  isRateLimited = true,
  onRetry,
  lockoutDurationSeconds = 60,
}) => {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(lockoutDurationSeconds);

  useEffect(() => {
    if (!isRateLimited) return;
    setSecondsRemaining(lockoutDurationSeconds);
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRateLimited, lockoutDurationSeconds]);

  if (!isRateLimited) return null;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-amber-50 border-2 border-amber-300/80 shadow-md space-y-4 text-amber-950 animate-in fade-in duration-300">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-800 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
          <ShieldAlert className="w-6 h-6 animate-pulse" />
        </div>

        <div className="space-y-1.5 flex-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200/80 text-amber-900 text-xs font-mono font-bold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              <span>Security Rate Limit Enforced</span>
            </div>
            <span className="text-xs font-mono font-bold text-amber-800 bg-white/70 px-3 py-1 rounded-full border border-amber-300">
              Lockout Active
            </span>
          </div>

          <h3 className="font-serif font-bold text-lg sm:text-xl text-amber-950 tracking-tight">
            Maximum Security-Code Lookup Attempts Reached
          </h3>

          <p className="text-xs sm:text-sm text-amber-900/90 font-light leading-relaxed">
            For security purposes and to prevent automated brute-force enumeration attacks, your IP address and account have been temporarily rate-limited after reaching the maximum threshold of lookup attempts.
          </p>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white/80 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-amber-700 flex-shrink-0" />
          <div className="text-xs">
            <span className="font-semibold text-amber-950 block">Temporary Lockout Period:</span>
            <span className="text-amber-800">
              {secondsRemaining > 0 ? (
                <>Automatic retry enabled in <strong className="font-mono font-bold text-amber-950">{secondsRemaining}s</strong></>
              ) : (
                <strong className="text-emerald-700 font-semibold">Lockout period expired. You may now retry lookups.</strong>
              )}
            </span>
          </div>
        </div>

        <button
          onClick={onRetry}
          disabled={secondsRemaining > 0}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-700 hover:bg-amber-800 disabled:bg-amber-300 disabled:cursor-not-allowed text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${secondsRemaining > 0 ? "" : "hover:rotate-180 transition-transform"}`} />
          <span>{secondsRemaining > 0 ? `Wait (${secondsRemaining}s)` : "Retry Lookup"}</span>
        </button>
      </div>

      <div className="flex items-center gap-2 text-[11px] text-amber-800/80 font-light pt-1 border-t border-amber-200/60">
        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 text-amber-700" />
        <span>
          If you believe this is an error or need assistance with your provider security code, please contact WelMed clinical support.
        </span>
      </div>
    </div>
  );
};
