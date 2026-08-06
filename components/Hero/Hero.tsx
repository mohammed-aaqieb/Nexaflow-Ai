"use client";
import DotBackground from "./DotBackground";
import HeroContent from "./HeroContent";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative isolate min-h-[100svh] overflow-hidden">
            <DotBackground />

            {/* Background Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),transparent_60%)]"
            />

            <div className="mx-auto flex min-h-[calc(100svh-88px)] max-w-5xl items-center justify-center px-6 py-8">
                <HeroContent />
            </div>
            
            

                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.8,
                        ease: "easeInOut",
                    }}
                    className="mt-3 text-xl text-primary text-center"
                >
                    ↓
                </motion.div>
            
        </section>
    );
}