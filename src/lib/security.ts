const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

/** Validates external URLs before rendering in href attributes */
export function isSafeExternalUrl(url: string): boolean {
  if (!url || url.startsWith("#") || url.startsWith("/")) return true;
  try {
    const parsed = new URL(url);
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/** Returns sanitized href or empty string if unsafe (open redirect / javascript: etc.) */
export function sanitizeHref(url: string): string {
  if (!url) return "";
  if (url.startsWith("#") || url.startsWith("/")) return url;
  return isSafeExternalUrl(url) ? url : "";
}

/** Sanitize filename for download attribute */
export function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 120) || "download";
}
