"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MAX_LOADING_MS = 2500;

interface LoadingScreenProps {
  onReady: () => void;
}

export function LoadingScreen({ onReady }: LoadingScreenProps) {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onReady();
      return;
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setVisible(false);
      onReady();
    };

    if (document.readyState === "complete") {
      finish();
      return;
    }

    const timeout = window.setTimeout(finish, MAX_LOADING_MS);
    window.addEventListener("load", finish, { once: true });
    document.fonts?.ready?.then(finish).catch(finish);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("load", finish);
    };
  }, [onReady, reducedMotion]);

  if (reducedMotion || !visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[var(--background)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          aria-hidden="true"
          data-no-click-effect
        >
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-[var(--foreground)]">
            Abhinav
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--muted)]">
            Initializing system...
          </p>
          <div className="mt-8 h-px w-24 bg-[var(--border)]">
            <motion.div
              className="h-full bg-[var(--accent)]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
