"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { usePageVisibility } from "@/hooks/usePageVisibility";

interface ReactiveGridProps {
  className?: string;
  density?: number;
  opacity?: number;
}

export function ReactiveGrid({
  className,
  density = 48,
  opacity = 0.35,
}: ReactiveGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const pageVisible = usePageVisibility();
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const visibleRef = useRef(true);
  const animationIdRef = useRef(0);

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

    const shouldAnimate = () =>
      visibleRef.current && pageVisible && !reducedMotion;

    const draw = () => {
      if (!shouldAnimate()) {
        animationIdRef.current = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const spacing = density;
      const { x: mx, y: my } = mouseRef.current;
      const influence = 120;

      for (let x = 0; x <= width; x += spacing) {
        for (let y = 0; y <= height; y += spacing) {
          const dx = mx - x;
          const dy = my - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const strength = Math.max(0, 1 - dist / influence);
          const alpha = 0.08 + strength * 0.35;

          ctx.beginPath();
          ctx.fillStyle = `rgba(77, 163, 255, ${alpha * opacity})`;
          ctx.arc(x, y, 1 + strength * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 * opacity})`;
      ctx.lineWidth = 0.5;
      for (let x = 0; x <= width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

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

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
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
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    if (shouldAnimate()) start();

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [density, opacity, reducedMotion, pageVisible]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-auto absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    />
  );
}
