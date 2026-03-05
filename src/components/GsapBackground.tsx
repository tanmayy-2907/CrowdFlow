import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function GsapBackground() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const dots = containerRef.current.children;
        const w = window.innerWidth;
        const h = window.innerHeight;

        Array.from(dots).forEach((dot) => {
            // Set initial random position
            gsap.set(dot, {
                x: Math.random() * w,
                y: Math.random() * h,
            });

            // Animate to new random positions smoothly
            gsap.to(dot, {
                x: () => Math.random() * w,
                y: () => Math.random() * h,
                duration: () => 15 + Math.random() * 20,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });
        });
    }, []);

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#0a0a0a]"
        >
            {/* Background gradient overlay for a polished look */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-bg z-10" />

            {Array.from({ length: 40 }).map((_, i) => (
                <div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-brand-safe opacity-30 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                />
            ))}

            {Array.from({ length: 20 }).map((_, i) => (
                <div
                    key={`w-${i}`}
                    className="absolute w-3 h-3 rounded-full bg-purple-500 opacity-20 shadow-[0_0_15px_rgba(168,85,247,0.8)] blur-[1px]"
                />
            ))}
        </div>
    );
}
