import { useState, useEffect } from "react";

/**
 * ==============================================================================
 * WELMED APP DOWNLOAD CONFIGURATION
 * ==============================================================================
 */

export const GOOGLE_DRIVE_DOWNLOAD_LINK =
  "https://drive.google.com/file/d/1Q1p77ZGnA1-Nd0J3hgTGHoeBJ0qiXuu8/view?usp=drive_link";

// Local storage key for in-app configuration overrides
export const LOCAL_STORAGE_DRIVE_LINK_KEY = "welmed_google_drive_download_link";

/**
 * Extracts a Google Drive File ID from various Google Drive URL formats.
 */
export function extractDriveFileId(rawUrl: string): string | null {
  if (!rawUrl) return null;
  const str = rawUrl.trim();

  // Pattern 1: /file/d/{fileId}/
  const fileDMatch = str.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileDMatch && fileDMatch[1]) return fileDMatch[1];

  // Pattern 2: id={fileId}
  const idParamMatch = str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch && idParamMatch[1]) return idParamMatch[1];

  // Pattern 3: /open?id={fileId} or /uc?id={fileId}
  const openMatch = str.match(/\/(?:open|uc)\?.*id=([a-zA-Z0-9_-]+)/);
  if (openMatch && openMatch[1]) return openMatch[1];

  return null;
}

/**
 * Converts any Google Drive URL to a direct file download link if possible.
 */
export function toDirectDriveDownloadUrl(rawUrl: string): string {
  const formatted = formatDownloadLink(rawUrl);
  const fileId = extractDriveFileId(formatted);
  if (fileId) {
    return `https://drive.google.com/uc?export=download&id=${fileId}`;
  }
  return formatted;
}

/**
 * Returns the currently active download link (checks localStorage first,
 * then falls back to default GOOGLE_DRIVE_DOWNLOAD_LINK).
 */
export function getActiveDownloadLink(): string {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(LOCAL_STORAGE_DRIVE_LINK_KEY);
    if (stored && stored.trim().length > 0) {
      return stored.trim();
    }
  }
  return GOOGLE_DRIVE_DOWNLOAD_LINK.trim();
}

/**
 * Checks whether a valid download link has been configured.
 */
export function isDownloadLinkConfigured(url?: string): boolean {
  const link = url || getActiveDownloadLink();
  return (
    Boolean(link) &&
    link !== "PASTE_YOUR_GOOGLE_DRIVE_LINK_HERE" &&
    link.length > 8 &&
    (link.startsWith("http://") || link.startsWith("https://") || link.startsWith("drive.google.com"))
  );
}

/**
 * Format link to ensure it has valid https scheme.
 */
export function formatDownloadLink(rawLink: string): string {
  const trimmed = rawLink.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * React hook to get the active download URL with real-time sync across server & local events.
 */
export function useDownloadLink(): string {
  const [link, setLink] = useState<string>(() => formatDownloadLink(getActiveDownloadLink()));

  useEffect(() => {
    let mounted = true;

    // Fetch server-configured drive link on initial load
    fetch("/api/download-link")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data?.url && typeof data.url === "string" && data.url.trim().length > 0) {
          const serverUrl = formatDownloadLink(data.url);
          setLink(serverUrl);
          // Sync to localStorage so offline access works too
          localStorage.setItem(LOCAL_STORAGE_DRIVE_LINK_KEY, serverUrl);
        }
      })
      .catch(() => {});

    const handleUpdate = () => {
      if (mounted) {
        setLink(formatDownloadLink(getActiveDownloadLink()));
      }
    };

    window.addEventListener("welmed_download_link_changed", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("welmed_download_link_changed", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return link;
}

/**
 * Save a custom Google Drive link to localStorage AND persist to server via API.
 */
export function setCustomDownloadLink(newUrl: string): void {
  if (typeof window !== "undefined") {
    const formatted = formatDownloadLink(newUrl);
    if (formatted) {
      localStorage.setItem(LOCAL_STORAGE_DRIVE_LINK_KEY, formatted);
    } else {
      localStorage.removeItem(LOCAL_STORAGE_DRIVE_LINK_KEY);
    }
    window.dispatchEvent(new Event("welmed_download_link_changed"));

    // Persist to server backend so all published users receive the updated link
    fetch("/api/download-link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: formatted }),
    }).catch(() => {});
  }
}

/**
 * Executes migration / redirect to the active Google Drive download link.
 */
export function migrateToDownloadLink(customUrl?: string): boolean {
  const link = customUrl || getActiveDownloadLink();
  if (!isDownloadLinkConfigured(link)) {
    return false;
  }
  
  // Prefer direct download URL if file ID is extractable
  const finalUrl = toDirectDriveDownloadUrl(link);
  
  try {
    const opened = window.open(finalUrl, "_blank", "noopener,noreferrer");
    if (!opened || opened.closed || typeof opened.closed === "undefined") {
      window.location.href = finalUrl;
    }
  } catch {
    window.location.href = finalUrl;
  }
  return true;
}
