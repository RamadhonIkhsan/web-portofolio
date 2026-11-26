"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "./useReducedMotion";

export interface ScrollAnimationSetupContext {
  isReducedMotion: boolean;
  scope: HTMLElement;
  mm: gsap.MatchMedia;
}

export type AnimationSetupCallback = (ctx: ScrollAnimationSetupContext) => void | (() => void);

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  setup: AnimationSetupCallback,
  dependencies: unknown[] = []
): RefObject<T | null> {
  const containerRef = useRef<T | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      setup({
        isReducedMotion: prefersReducedMotion,
        scope: element,
        mm,
      });
    }, element);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, ...dependencies]);

  return containerRef;
}

export default useScrollAnimation;
