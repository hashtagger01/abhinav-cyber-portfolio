"use client";

import { useCallback, useState } from "react";
import { ClickEffects } from "@/components/ClickEffects";
import { LoadingScreen } from "@/components/LoadingScreen";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { ThemeProvider } from "@/components/ThemeProvider";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <ThemeProvider>
      {!ready && <LoadingScreen onReady={onReady} />}
      {children}
      <ClickEffects />
      <MobileStickyCta />
    </ThemeProvider>
  );
}
