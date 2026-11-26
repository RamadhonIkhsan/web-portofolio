"use client";
import React, { useRef } from "react";
import { useScramble, UseScrambleOptions } from "@/hooks/useScramble";
export interface ScrambleTextProps extends Omit<UseScrambleOptions, "text"> {
    id?: string;
    text: string;
    as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
    className?: string;
    style?: React.CSSProperties;
    alignJustify?: boolean;
}
export function ScrambleText({
    id,
    text,
    as: Component = "div",
    className = "",
    style,
    alignJustify = false,
    mode = "scroll",
    scrub = 0.6,
    start = "top 10%",
    end = "bottom 10%",
    duration = 1.4,
    triggerRef,
}: ScrambleTextProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    useScramble(containerRef, {
        text,
        mode,
        scrub,
        start,
        end,
        duration,
        triggerRef,
    });
    const words = text.trim().split(/\s+/);

    return (
        <Component id={id} className={`relative w-full ${className}`} style={style}>
            <span className="sr-only">{text}</span>
            <div
                ref={containerRef}
                aria-hidden="true"
                style={{
                    ...(alignJustify ? { textAlign: "justify", textAlignLast: "justify" } : {}),
                    ...style,
                }}
                className="w-full select-none"
            >
                {words.map((word, wordIdx) => (
                    <React.Fragment key={wordIdx}>
                        <span className="scramble-word inline-block whitespace-nowrap">
                            {Array.from(word).map((char, charIdx) => (
                                <span
                                    key={charIdx}
                                    data-char={char}
                                    className="scramble-char inline-block"
                                >
                                    {char}
                                </span>
                            ))}
                        </span>
                        {wordIdx < words.length - 1 && " "}
                    </React.Fragment>
                ))}
            </div>
        </Component>
    );
}
export default ScrambleText;