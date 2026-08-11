import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { sanitizeFilename, sanitizeHref } from "@/lib/security";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function downloadFile(url: string, filename: string) {
  const safeUrl = sanitizeHref(url);
  if (!safeUrl) return;

  const anchor = document.createElement("a");
  anchor.href = safeUrl;
  anchor.download = sanitizeFilename(filename);
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
