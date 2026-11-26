"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface DotMatrixCanvasProps {
  text: string;
  className?: string;
}

export const DotMatrixCanvas: React.FC<DotMatrixCanvasProps> = ({ text, className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const pulseRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let activeDots: { x: number; y: number; baseRadius: number }[] = [];
    let rafId: number | null = null;
    let canvasWidth = 0;
    let canvasHeight = 0;

    const draw = () => {
      rafId = null;
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.fillStyle = "#0a0a0a";

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const pulse = pulseRef.current;
      const maxDist = 80;

      for (let i = 0; i < activeDots.length; i++) {
        const dot = activeDots[i];
        let radius = dot.baseRadius + pulse * 1.5;

        if (!prefersReducedMotion && mx > -500) {
          const dx = dot.x - mx;
          const dy = dot.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            radius += (1 - dist / maxDist) * 2.5;
          }
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const scheduleDraw = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const init = () => {
      const { width, height } = container.getBoundingClientRect();
      if (width === 0 || height === 0) return;

      canvasWidth = width;
      canvasHeight = height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const offCtx = offscreen.getContext("2d");

      activeDots = [];
      if (offCtx) {
        offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const displayFont =
          getComputedStyle(document.documentElement)
            .getPropertyValue("--font-display")
            .trim() || "sans-serif";
        offCtx.font = `700 18vw ${displayFont}, sans-serif`;
        offCtx.textAlign = "center";
        offCtx.textBaseline = "bottom";
        offCtx.fillStyle = "#000000";
        offCtx.fillText(text, width / 2, height * 1.15);

        const imageData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height);
        const spacing = 6;

        for (let x = 0; x < width; x += spacing) {
          for (let y = 0; y < height; y += spacing) {
            const pixelX = Math.round(x * dpr);
            const pixelY = Math.round(y * dpr);
            const index = (pixelY * offscreen.width + pixelX) * 4 + 3;
            if (imageData.data[index] > 128) {
              activeDots.push({ x, y, baseRadius: 1.3 });
            }
          }
        }
      }

      scheduleDraw();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!prefersReducedMotion) {
            const pulseObj = { val: 0 };
            gsap.to(pulseObj, {
              val: 1,
              duration: 0.6,
              ease: "sine.inOut",
              repeat: 1,
              yoyo: true,
              onUpdate: () => {
                pulseRef.current = pulseObj.val;
                scheduleDraw();
              },
            });
          }
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      scheduleDraw();
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
      scheduleDraw();
    };

    window.addEventListener("resize", init);
    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    init();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", init);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [text, prefersReducedMotion]);

  return (
    <div ref={containerRef} className={`relative w-full h-full pointer-events-auto ${className}`}>
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
