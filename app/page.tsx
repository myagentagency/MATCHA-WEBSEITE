"use client";

import MatchaCanvas from "@/components/MatchaCanvas";
import Menu from "@/components/Menu";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";


export default function Home() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Fade out canvas at the end to reveal menu cleanly
    const canvasOpacity = useTransform(scrollYProgress, [0.8, 0.9], [1, 0]);
    const menuY = useTransform(scrollYProgress, [0.85, 1], ["100%", "0%"]);

    return (
        <main ref={containerRef} className="relative w-full">
            {/* 
        Scroll Driver:
        400vh total height ensures we have enough room to scroll through the animation comfortably.
      */}
            <div className="h-[500vh] relative">

                {/* Fixed Background Layer */}
                <div className="fixed inset-0 z-0">
                    <motion.div style={{ opacity: canvasOpacity }} className="w-full h-full">
                        <MatchaCanvas />
                    </motion.div>
                </div>

                {/* Floating Text Overlays (Scroll Beats) */}

                {/* Beat A: 0-20% */}
                <Section range={[0.05, 0.15]} progress={scrollYProgress}>
                    <h1 className="font-serif text-6xl md:text-8xl text-zen-green mb-4">Finding Your Nature</h1>
                    <p className="font-sans text-xl text-zen-green/70 tracking-wide">
                        Ceremonial grade stone-ground matcha from Uji.
                    </p>
                </Section>

                {/* Beat B: 25-45% */}
                <Section range={[0.30, 0.40]} progress={scrollYProgress} align="right">
                    <h2 className="font-serif text-5xl md:text-7xl text-zen-green mb-4">The Perfect Froth</h2>
                    <p className="font-sans text-xl text-zen-green/70 tracking-wide">
                        Whisked to a creamy jade peak.
                    </p>
                </Section>

                {/* Beat C: 50-70% - Logo Reveal */}
                <Section range={[0.55, 0.65]} progress={scrollYProgress} align="center">
                    <div className="flex flex-col items-center">
                        {/* Placeholder for Logo - using text for now, but styled like a logo */}
                        <span className="font-serif text-8xl md:text-9xl text-zen-gold tracking-tighter">
                            KENCHO
                        </span>
                        <span className="font-sans text-sm tracking-[0.3em] text-zen-green mt-4 uppercase">
                            Munich
                        </span>
                    </div>
                </Section>

            </div>

            {/* Final Section: Menu (Scroll Beat D) */}
            <div className="relative z-10 bg-zen-bg min-h-screen">
                <Menu />
            </div>

        </main>
    );
}

// Helper component for Scroll Sections
function Section({
    children,
    range,
    progress,
    align = "left"
}: {
    children: React.ReactNode,
    range: [number, number],
    progress: any,
    align?: "left" | "right" | "center"
}) {
    const opacity = useTransform(progress, [range[0] - 0.05, range[0], range[1], range[1] + 0.05], [0, 1, 1, 0]);
    const y = useTransform(progress, [range[0] - 0.05, range[1] + 0.05], [50, -50]);

    const alignClass = {
        left: "items-start text-left pl-12 md:pl-32",
        right: "items-end text-right pr-12 md:pr-32",
        center: "items-center text-center px-4"
    }[align];

    return (
        <motion.div
            style={{ opacity, y }}
            className={`fixed inset-0 flex flex-col justify-center pointer-events-none z-10 ${alignClass}`}
        >
            {children}
        </motion.div>
    );
}
