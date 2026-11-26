"use client";

import React, { useRef } from "react";
import { ScrambleText } from "@/components/ui/ScrambleText";

const MANIFESTO_STATEMENT =
  "OVER 5 YEARS OF EXPERTISE IN BUILDING INTERACTIVE WEB APPLICATIONS USING REACT.JS AND NEXT.JS FOR FRONTEND, AND LARAVEL FOR FULLSTACK. EXPERIENCED IN CI/CD AND DOCKER FOR DEPLOYMENT IN PRODUCTION ENVIRONMENTS.";

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      aria-labelledby="manifesto-title"
      className="relative min-h-screen w-full flex flex-col justify-between p-6 sm:p-12 lg:p-16 border-b border-white/10 bg-[var(--bg-dark)] overflow-hidden"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-widest font-hud text-[var(--text-dim)] border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-[var(--purple-light)]" />
          <span className="text-[var(--purple-light)] font-semibold">[ 01 // PROFILE ]</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>FRONTEND &amp; FULLSTACK DEVELOPER</span>
          <span className="text-white/20">|</span>
          <span className="text-[var(--lime)]">OVER 5 YEARS OF EXPERIENCE</span>
        </div>
      </div>

      <div className="my-auto py-12 sm:py-16 w-full max-w-7xl mx-auto">
        <ScrambleText
          as="h2"
          id="manifesto-title"
          text={MANIFESTO_STATEMENT}
          alignJustify
          mode="scroll"
          scrub={0.6}
          start="top 80%"
          end="bottom 40%"
          triggerRef={sectionRef}
          className="font-display font-bold uppercase tracking-tight text-white leading-[1.05]"
          style={{
            fontSize: "clamp(32px, 5vw, 80px)",
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10 font-hud text-xs text-[var(--text-dim)]">
        <div>
          <span className="text-white uppercase block mb-1">01 / FRONTEND &amp; UI/UX</span>
          <p className="leading-relaxed">
            React.js, Next.js, Tailwind CSS, SCSS, Ant Design, Framer Motion, Responsive Design, Design System, and Custom Component Library.
          </p>
        </div>
        <div>
          <span className="text-white uppercase block mb-1">02 / FULLSTACK</span>
          <p className="leading-relaxed">
            Laravel backend and fullstack architecture, database design, and REST API integration for dynamic enterprise applications.
          </p>
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-white uppercase block mb-1">03 / DEVOPS &amp; TOOLS</span>
            <p className="text-[var(--lime)] font-semibold">GIT // DOCKER // CI/CD // DEBUGGING</p>
          </div>
          <div className="text-[10px] text-white/70 pt-2 font-mono">
            PARAKANMUNCANG, KEC. CIMANGGUNG, KAB. SUMEDANG
          </div>
        </div>
      </div>
    </section>
  );
}

export default Manifesto;
