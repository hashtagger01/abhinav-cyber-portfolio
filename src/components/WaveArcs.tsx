"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { usePageVisibility } from "@/hooks/usePageVisibility";

interface WaveArcsProps {
  className?: string;
  intensity?: number;
}

export function WaveArcs({ className, intensity = 1 }: WaveArcsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const pageVisible = usePageVisibility();
  const visibleRef = useRef(true);
  const animationIdRef = useRef(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const shouldAnimate = () => visibleRef.current && pageVisible;

    const drawArc = (
      cx: number,
      cy: number,
      radius: number,
      start: number,
      end: number,
      alpha: number,
    ) => {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(77, 163, 255, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.arc(cx, cy, radius, start, end);
      ctx.stroke();
    };

    const draw = () => {
      if (!shouldAnimate()) {
        animationIdRef.current = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.72;
      const cy = height * 0.55;
      const baseRadius = Math.min(width, height) * 0.28;
      const arcCount = reducedMotion ? 4 : 8;
      const time = timeRef.current;

      for (let i = 0; i < arcCount; i++) {
        const radius = baseRadius + i * 36;
        const wave = reducedMotion ? 0 : Math.sin(time * 0.001 + i * 0.6) * 8;
        const alpha = (0.08 + (arcCount - i) * 0.025) * intensity;
        const start = Math.PI * 0.85 + wave * 0.002;
        const end = Math.PI * 1.65 + wave * 0.002;
        drawArc(cx, cy, radius + wave, start, end, alpha);
      }

      ctx.strokeStyle = `rgba(56, 217, 169, ${0.06 * intensity})`;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 3; i++) {
        const y = height * 0.2 + i * 40 + (reducedMotion ? 0 : Math.sin(time * 0.002 + i) * 6);
        ctx.beginPath();
        ctx.moveTo(width * 0.1, y);
        ctx.lineTo(width * 0.45, y + 10);
        ctx.stroke();
      }

      if (!reducedMotion) timeRef.current += 16;
      animationIdRef.current = requestAnimationFrame(draw);
    };

    const start = () => {
      if (animationIdRef.current) return;
      animationIdRef.current = requestAnimationFrame(draw);
    };

    const stop = () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (shouldAnimate()) start();
        else stop();
      },
      { threshold: 0.05 },
    );

    const resizeObserver = new ResizeObserver(resize);

    resize();
    intersectionObserver.observe(canvas);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);
    if (shouldAnimate()) start();

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [intensity, reducedMotion, pageVisible]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    />
  );
}
