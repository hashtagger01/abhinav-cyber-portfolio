"use client";

import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { usePageVisibility } from "@/hooks/usePageVisibility";

type ClickEffect = {
  x: number;
  y: number;
  createdAt: number;
};

const MAX_EFFECTS = 24;
const DURATION = 600;

export function ClickEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const effectsRef = useRef<ClickEffect[]>([]);
  const reducedMotion = useReducedMotion();
  const pageVisible = usePageVisibility();
  const animationIdRef = useRef(0);

  const addEffect = useCallback(
    (x: number, y: number) => {
      if (reducedMotion) return;
      effectsRef.current.push({ x, y, createdAt: performance.now() });
      if (effectsRef.current.length > MAX_EFFECTS) {
        effectsRef.current = effectsRef.current.slice(-MAX_EFFECTS);
      }
    },
    [reducedMotion],
  );

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-no-click-effect]")) return;
      addEffect(e.clientX, e.clientY);
    };

    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [addEffect]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const draw = (now: number) => {
      effectsRef.current = effectsRef.current.filter(
        (effect) => now - effect.createdAt < DURATION,
      );

      if (!pageVisible && effectsRef.current.length === 0) {
        animationIdRef.current = 0;
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const effect of effectsRef.current) {
        const progress = (now - effect.createdAt) / DURATION;
        const alpha = 1 - progress;
        const size = 8 + progress * 28;

        ctx.save();
        ctx.translate(effect.x, effect.y);
        ctx.globalAlpha = alpha * 0.7;

        ctx.strokeStyle = "rgba(77, 163, 255, 0.9)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-size, 0);
        ctx.lineTo(size, 0);
        ctx.moveTo(0, -size);
        ctx.lineTo(0, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, size * 0.55, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(56, 217, 169, 0.5)";
        ctx.stroke();

        ctx.restore();
      }

      if (effectsRef.current.length > 0 || pageVisible) {
        animationIdRef.current = requestAnimationFrame(draw);
      } else {
        animationIdRef.current = 0;
      }
    };

    const start = () => {
      if (animationIdRef.current) return;
      animationIdRef.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    start();

    return () => {
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion, pageVisible]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    />
  );
}
