"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const nameWrapperRef = useRef<HTMLDivElement>(null);
  const roleTagRef = useRef<HTMLDivElement>(null);
  const introParaRef = useRef<HTMLParagraphElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const portraitWrapperRef = useRef<HTMLDivElement>(null);

  const redLayerRef = useRef<HTMLDivElement>(null);
  const cyanLayerRef = useRef<HTMLDivElement>(null);
  const sliceOverlayRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const ctx = gsap.context(() => {
      const nameLines = heroEl.querySelectorAll(".hero-name-line");
      const roleTag = roleTagRef.current;
      const introPara = introParaRef.current;
      const scrollHint = scrollHintRef.current;
      const portrait = portraitWrapperRef.current;
      const redLayer = redLayerRef.current;
      const cyanLayer = cyanLayerRef.current;
      const sliceOverlay = sliceOverlayRef.current;

      if (prefersReducedMotion) {
        gsap.set(nameLines, { yPercent: 0, opacity: 1 });
        gsap.set([roleTag, introPara, scrollHint, portrait], { opacity: 1, y: 0 });
        if (redLayer && cyanLayer) {
          gsap.set(redLayer, { x: -2 });
          gsap.set(cyanLayer, { x: 2 });
        }
        return;
      }

      gsap.set(nameLines, { yPercent: 110 });
      gsap.set([roleTag, introPara, scrollHint], { opacity: 0, y: 24 });
      gsap.set(portrait, { opacity: 0, scale: 0.96 });
      if (redLayer && cyanLayer) {
        gsap.set(redLayer, { x: -3 });
        gsap.set(cyanLayer, { x: 3 });
      }

      const runIntroSequence = () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.to([introPara, roleTag], {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        });

        tl.to(
          nameLines,
          {
            yPercent: 0,
            duration: 1.15,
            stagger: 0.16,
            ease: "power4.out",
          },
          "-=0.5"
        );

        tl.to(
          portrait,
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: "power2.out",
            onStart: () => {
              if (redLayer && cyanLayer) {
                gsap.fromTo(
                  [redLayer, cyanLayer],
                  { x: (i) => (i === 0 ? -12 : 12) },
                  {
                    x: (i) => (i === 0 ? -3 : 3),
                    duration: 0.25,
                    ease: "elastic.out(1, 0.3)",
                  }
                );
              }
            },
          },
          "-=0.7"
        );

        tl.to(
          scrollHint,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.4"
        );
      };

      const isReady =
        typeof window !== "undefined" &&
        Boolean((window as unknown as { __PORTFOLIO_READY__?: boolean }).__PORTFOLIO_READY__);

      if (isReady) {
        runIntroSequence();
      } else {
        const handleReady = () => runIntroSequence();
        window.addEventListener("ready", handleReady, { once: true });
      }

      let burstTimer: NodeJS.Timeout;

      const triggerIdleGlitch = () => {
        if (!sliceOverlay || !redLayer || !cyanLayer) return;

        const sliceTop = Math.floor(Math.random() * 70);
        const sliceHeight = Math.floor(Math.random() * 20) + 8;
        const sliceBottom = sliceTop + sliceHeight;
        const shiftX = (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 6 + 6);

        gsap.set(sliceOverlay, {
          clipPath: `polygon(0% ${sliceTop}%, 100% ${sliceTop}%, 100% ${sliceBottom}%, 0% ${sliceBottom}%)`,
          x: shiftX,
          opacity: 0.9,
        });

        gsap.to(redLayer, { x: -shiftX * 1.3, duration: 0.08, yoyo: true, repeat: 1 });
        gsap.to(cyanLayer, { x: shiftX * 1.3, duration: 0.08, yoyo: true, repeat: 1 });

        const burstDuration = Math.random() * 50 + 90;
        setTimeout(() => {
          gsap.set(sliceOverlay, { opacity: 0, x: 0, clipPath: "none" });
          gsap.set(redLayer, { x: -3 });
          gsap.set(cyanLayer, { x: 3 });
        }, burstDuration);

        scheduleNextBurst();
      };

      const scheduleNextBurst = () => {
        const delay = Math.random() * 3000 + 3000;
        burstTimer = setTimeout(triggerIdleGlitch, delay);
      };

      scheduleNextBurst();

      const velocityProxy = { offset: 3 };

      ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const targetOffset = Math.min(22, velocity / 140 + 3);

          gsap.to(velocityProxy, {
            offset: targetOffset,
            duration: 0.1,
            overwrite: "auto",
            onUpdate: () => {
              if (redLayer && cyanLayer) {
                gsap.set(redLayer, { x: -velocityProxy.offset });
                gsap.set(cyanLayer, { x: velocityProxy.offset });
              }
            },
            onComplete: () => {
              gsap.to(velocityProxy, {
                offset: 3,
                duration: 0.45,
                ease: "power2.out",
                onUpdate: () => {
                  if (redLayer && cyanLayer) {
                    gsap.set(redLayer, { x: -velocityProxy.offset });
                    gsap.set(cyanLayer, { x: velocityProxy.offset });
                  }
                },
              });
            },
          });
        },
      });

      const scrubTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (nameWrapperRef.current) {
        scrubTimeline.to(
          nameWrapperRef.current,
          {
            yPercent: -35,
            opacity: 0.25,
            ease: "none",
          },
          0
        );
      }

      if (portraitWrapperRef.current) {
        scrubTimeline.to(
          portraitWrapperRef.current,
          {
            yPercent: -18,
            ease: "none",
          },
          0
        );
      }

      return () => {
        clearTimeout(burstTimer);
      };
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative min-h-screen w-full flex flex-col justify-between pt-20 sm:pt-24 lg:pt-28 pb-8 sm:pb-12 px-6 sm:px-12 lg:px-16 border-b border-white/10 overflow-hidden bg-[var(--bg-dark)]"
    >
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="rgb-split-red" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0"
            />
          </filter>
          <filter id="rgb-split-cyan" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto w-full">
        <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-8 sm:space-y-12">
          <div className="space-y-4">
            <div ref={roleTagRef}>
              <span className="inline-block px-3 py-1 text-xs uppercase tracking-widest font-hud bg-[var(--lime)]/10 text-[var(--lime)] border border-[var(--lime)]/30 select-none">
                [ 00 // FRONTEND &amp; FULLSTACK DEVELOPER ]
              </span>
            </div>
            <p
              ref={introParaRef}
              className="max-w-xl text-base sm:text-lg lg:text-xl font-hud text-[var(--text-dim)] leading-relaxed tracking-wide"
            >
              Over 5 years of expertise in building interactive web applications using
              React.js and Next.js for Frontend, and Laravel for Fullstack. Experienced in
              CI/CD and Docker for deployment in production environments.
            </p>
          </div>

          <div ref={nameWrapperRef}>
            <h1
              id="hero-title"
              className="font-display font-bold uppercase tracking-tight text-white select-none"
              style={{
                fontSize: "clamp(42px, 11vw, 140px)",
                lineHeight: "0.85",
              }}
            >
              <div className="overflow-hidden">
                <span className="hero-name-line block">RAMADHON IKHSAN</span>
              </div>
              <div className="overflow-hidden">
                <span className="hero-name-line block text-[var(--lime)]">PRASETYA</span>
              </div>
            </h1>
          </div>

          <div
            ref={scrollHintRef}
            className="flex items-center gap-3 font-hud text-xs uppercase tracking-widest text-[var(--text-dim)] pt-4"
          >
            <span className="text-[var(--lime)] font-mono">↓</span>
            <span>SCROLL DOWN // PROFILE &amp; STACK</span>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={portraitWrapperRef}
            className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] aspect-[3/4] bg-[#0c0c0c] border border-white/15 p-2 shadow-2xl select-none"
          >
            <div className="absolute -top-1.5 -left-1.5 font-hud text-[10px] text-[var(--lime)] select-none pointer-events-none">
              ┌
            </div>
            <div className="absolute -top-1.5 -right-1.5 font-hud text-[10px] text-[var(--lime)] select-none pointer-events-none">
              ┐
            </div>
            <div className="absolute -bottom-1.5 -left-1.5 font-hud text-[10px] text-[var(--lime)] select-none pointer-events-none">
              └
            </div>
            <div className="absolute -bottom-1.5 -right-1.5 font-hud text-[10px] text-[var(--lime)] select-none pointer-events-none">
              ┘
            </div>

            <div className="relative w-full h-full overflow-hidden bg-black">
              <div className="relative w-full h-full">
                <Image
                  src="/profile.png"
                  alt="Portrait of Ramadhon Ikhsan Prasetya"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover grayscale-90 contrast-100"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/100 via-black/0 to-black/100" />
              </div>

              <div
                ref={redLayerRef}
                className="absolute inset-0 pointer-events-none mix-blend-screen"
                style={{ filter: "url(#rgb-split-red)" }}
                aria-hidden="true"
              >
                <Image
                  src="/profile.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover grayscale contrast-125"
                />
              </div>

              <div
                ref={cyanLayerRef}
                className="absolute inset-0 pointer-events-none mix-blend-screen"
                style={{ filter: "url(#rgb-split-cyan)" }}
                aria-hidden="true"
              >
                <Image
                  src="/profile.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover grayscale contrast-125"
                />
              </div>

              <div
                ref={sliceOverlayRef}
                className="absolute inset-0 pointer-events-none opacity-0 mix-blend-difference"
                aria-hidden="true"
              >
                <Image
                  src="/profile.png"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  className="object-cover invert contrast-200"
                />
              </div>

              <div
                className="absolute inset-0 pointer-events-none z-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.15) 0px, rgba(0, 0, 0, 0.15) 1px, transparent 1px, transparent 2px)",
                }}
                aria-hidden="true"
              />

              <div className="absolute bottom-2 left-2 right-2 z-30 flex items-center justify-between font-hud text-[9px] uppercase tracking-widest text-white/70 px-2 py-1 bg-black/70 border border-white/10 pointer-events-none">
                <span>PARAKANMUNCANG, SUMEDANG</span>
                <span className="text-[var(--lime)]">WEST JAVA, ID</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
