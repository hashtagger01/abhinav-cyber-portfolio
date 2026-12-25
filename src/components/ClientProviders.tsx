"use client";

import { ClickEffects } from "@/components/ClickEffects";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { ThemeProvider } from "@/components/ThemeProvider";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <ClickEffects />
      <MobileStickyCta />
    </ThemeProvider>
  );
}
