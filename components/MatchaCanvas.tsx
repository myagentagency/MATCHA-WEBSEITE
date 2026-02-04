"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";

const FRAME_COUNT = 191; // 0 to 191
const IMAGES_DIR = "/sequence";

interface Size {
    width: number;
    height: number;
}

export default function MatchaCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [size, setSize] = useState<Size>({ width: 0, height: 0 });
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [loadProgress, setLoadProgress] = useState(0);
    const imagesRef = useRef<HTMLImageElement[]>([]);

    // Scroll logic
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 50,
        damping: 20,
        restDelta: 0.001,
    });

    const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT]);

    // Handle Resize
    useEffect(() => {
        const updateSize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };
        window.addEventListener("resize", updateSize);
        updateSize();
        return () => window.removeEventListener("resize", updateSize);
    }, []);

    // Preload Images
    useEffect(() => {
        let loadedCount = 0;
        const imgs: HTMLImageElement[] = [];

        for (let i = 0; i <= FRAME_COUNT; i++) {
            const img = new Image();
            // Pads with 3 zeros e.g., 001.jpg
            const paddedIndex = i.toString().padStart(3, "0");
            img.src = `${IMAGES_DIR}/${paddedIndex}.jpg`;

            const onFinish = () => {
                loadedCount++;
                setLoadProgress((loadedCount / (FRAME_COUNT + 1)) * 100);
                if (loadedCount >= FRAME_COUNT + 1) {
                    setImagesLoaded(true);
                }
            };

            img.onload = onFinish;
            img.onerror = () => {
                console.error(`Failed to load frame: ${i}`);
                onFinish(); // Count it anyway to avoid hanging
            };

            imgs.push(img);
        }
        imagesRef.current = imgs;
    }, []);

    // Sync Canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const render = (val: number) => {
            const index = Math.min(FRAME_COUNT, Math.max(0, Math.round(val)));
            const img = imagesRef.current[index];

            if (!img || !img.complete || img.naturalWidth === 0) return;

            // High DPI scaling
            const dpr = window.devicePixelRatio || 1;
            canvas.width = size.width * dpr;
            canvas.height = size.height * dpr;
            ctx.scale(dpr, dpr);

            // "Cover" logic for drawing image
            // Calculate aspect ratios
            const imgRatio = img.width / img.height;
            const canvasRatio = size.width / size.height;

            let renderWidth, renderHeight, offsetX, offsetY;

            if (canvasRatio > imgRatio) {
                // Canvas is wider than image (crop top/bottom)
                renderWidth = size.width;
                renderHeight = size.width / imgRatio;
                offsetX = 0;
                offsetY = (size.height - renderHeight) / 2;
            } else {
                // Canvas is taller than image (crop sides)
                renderWidth = size.height * imgRatio;
                renderHeight = size.height;
                offsetX = (size.width - renderWidth) / 2;
                offsetY = 0;
            }

            // Enable smooth image scaling
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';

            ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
        };

        const unsubscribe = frameIndex.on("change", (latest) => {
            if (imagesLoaded) {
                render(latest);
            }
        });

        // Initial render call to ensure first frame is drawn when loaded
        if (imagesLoaded) {
            render(frameIndex.get());
        }

        return () => unsubscribe();
    }, [size, imagesLoaded, frameIndex]);

    return (
        <div className="fixed inset-0 z-0 bg-zen-bg overflow-hidden">
            {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center z-50 bg-zen-bg">
                    <div className="flex flex-col items-center gap-4">
                        {/* Breathing Lotus/Circle illustration could go here */}
                        <div className="w-16 h-16 rounded-full border-2 border-zen-green/30 border-t-zen-green animate-spin" />
                        <p className="text-zen-green font-serif animate-breathe tracking-widest text-sm uppercase">
                            Preparing Ritual... {Math.round(loadProgress)}%
                        </p>
                    </div>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-full"
                style={{ width: "100%", height: "100%", opacity: imagesLoaded ? 1 : 0, transition: "opacity 1s ease-in-out" }}
            />
        </div>
    );
}
