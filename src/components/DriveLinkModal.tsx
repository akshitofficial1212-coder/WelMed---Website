import React, { useState, useEffect } from "react";
import {
  Link2,
  ExternalLink,
  Check,
  Copy,
  AlertCircle,
  HelpCircle,
  Sparkles,
  X,
  ShieldCheck,
} from "lucide-react";
import {
  getActiveDownloadLink,
  setCustomDownloadLink,
  isDownloadLinkConfigured,
  formatDownloadLink,
  GOOGLE_DRIVE_DOWNLOAD_LINK,
} from "../config/downloadConfig";

interface DriveLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLinkUpdated?: (newLink: string) => void;
}

export const DriveLinkModal: React.FC<DriveLinkModalProps> = ({
  isOpen,
  onClose,
  onLinkUpdated,
}) => {
  const [inputUrl, setInputUrl] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const active = getActiveDownloadLink();
      setInputUrl(active === GOOGLE_DRIVE_DOWNLOAD_LINK && !isDownloadLinkConfigured(active) ? "" : active);
      setStatusMessage(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const formatted = formatDownloadLink(inputUrl);

    if (!formatted || formatted === "https://") {
      setStatusMessage("Please enter a valid link (e.g., https://drive.google.com/...)");
      return;
    }

    setCustomDownloadLink(formatted);
    setStatusMessage("Saved successfully! Anyone clicking Download will now be migrated to this link.");
    if (onLinkUpdated) onLinkUpdated(formatted);

    setTimeout(() => {
      onClose();
    }, 1200);
  };

  const handleTestLink = () => {
    const formatted = formatDownloadLink(inputUrl);
    if (!formatted) return;
    window.open(formatted, "_blank", "noopener,noreferrer");
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputUrl(text.trim());
        setStatusMessage("Pasted from clipboard! Click 'Save Link' below.");
      }
    } catch {
      setStatusMessage("Clipboard access denied. Please right-click or press Ctrl+V to paste.");
    }
  };

  const handleResetToDefault = () => {
    localStorage.removeItem("welmed_google_drive_download_link");
    setInputUrl("");
    setStatusMessage("Reset to default configuration.");
    if (onLinkUpdated) onLinkUpdated(GOOGLE_DRIVE_DOWNLOAD_LINK);
  };

  const isConfigured = isDownloadLinkConfigured(inputUrl);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2B2320]/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drive-modal-title"
    >
      <div className="bg-[#FCFAF5] rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-[#2B2320]/15 shadow-2xl space-y-6 my-auto text-[#2B2320]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#2B2320]/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#922B20]/10 text-[#922B20] flex items-center justify-center font-bold">
              <Link2 className="w-5 h-5" />
            </div>
            <div>
              <h3 id="drive-modal-title" className="font-serif text-xl font-bold text-[#2B2320]">
                Embed Google Drive Download Link
              </h3>
              <p className="text-xs text-[#2B2320]/70">
                Paste your Google Drive link here so anyone clicking download is migrated to it.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#2B2320]/5 hover:bg-[#2B2320]/10 text-[#2B2320] flex items-center justify-center text-sm font-bold cursor-pointer transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="drive-url-input" className="text-xs font-semibold text-[#2B2320]">
                Google Drive URL / Cloud Download Link:
              </label>
              <button
                type="button"
                onClick={handlePasteClipboard}
                className="text-[11px] font-medium text-[#922B20] hover:underline cursor-pointer flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Paste from Clipboard</span>
              </button>
            </div>

            <div className="relative">
              <input
                id="drive-url-input"
                type="url"
                value={inputUrl}
                onChange={(e) => {
                  setInputUrl(e.target.value);
                  setStatusMessage(null);
                }}
                placeholder="https://drive.google.com/file/d/1.../view?usp=sharing"
                className="w-full px-4 py-3 rounded-2xl border border-[#2B2320]/20 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-[#922B20]/40 bg-white pr-20 shadow-inner"
                autoFocus
              />
              {inputUrl && (
                <button
                  type="button"
                  onClick={() => setInputUrl("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 text-[11px] text-[#2B2320]/50 hover:text-[#2B2320] cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Quick status message */}
          {statusMessage && (
            <div className="p-3 rounded-xl bg-[#FAF2DD] border border-[#922B20]/20 text-xs text-[#2B2320] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#922B20] shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* How to get Drive link guide */}
          <div className="p-4 rounded-2xl bg-[#E8EFE9]/60 border border-[#2D5A34]/20 space-y-2 text-xs text-[#2B2320]/80">
            <div className="flex items-center gap-2 font-bold text-[#2D5A34]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>How to get your Google Drive download link:</span>
            </div>
            <ol className="list-decimal pl-4 space-y-1 leading-relaxed text-[11px]">
              <li>Upload your APK or app files to Google Drive.</li>
              <li>Right-click the file &rarr; select <strong>Share</strong> &rarr; <strong>Share</strong>.</li>
              <li>Under General access, change to <strong>"Anyone with the link"</strong>.</li>
              <li>Click <strong>Copy link</strong> and paste it into the field above.</li>
            </ol>
          </div>

          {/* Code Configuration Alternative Note */}
          <div className="p-3.5 rounded-2xl bg-white border border-[#2B2320]/10 text-xs text-[#2B2320]/75 space-y-1">
            <div className="font-semibold text-[11px] text-[#2B2320]">
              You can also edit directly in code:
            </div>
            <p className="text-[11px] font-mono text-[#922B20]">
              src/config/downloadConfig.ts &rarr; GOOGLE_DRIVE_DOWNLOAD_LINK
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {isConfigured && (
                <button
                  type="button"
                  onClick={handleTestLink}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#FAF2DD] transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#922B20]" />
                  <span>Test Link</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleResetToDefault}
                className="text-[11px] text-[#2B2320]/60 hover:text-[#922B20] underline cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full border border-[#2B2320]/15 text-xs font-semibold text-[#2B2320] hover:bg-[#2B2320]/5 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#922B20] text-[#FAF7F2] text-xs font-bold hover:bg-[#782218] transition-all cursor-pointer shadow-xs inline-flex items-center gap-1.5 active:scale-95"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Link</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
