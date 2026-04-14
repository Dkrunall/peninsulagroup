"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    className="w-full h-full object-cover opacity-60 grayscale"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Overlay Gradient - Cinematic Monochrome */}
            <div className="absolute inset-0 bg-black/40 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 z-10" />

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-6xl mx-auto mix-blend-difference">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                >
                    <span className="block font-sans text-white/80 text-xs md:text-sm tracking-[0.6em] uppercase mb-8 md:mb-12">
                        The Peninsula Group
                    </span>

                    <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] text-white tracking-tight mb-12">
                        <span className="block">Beyond</span>
                        <span className="block italic font-light opacity-90">Expectation</span>
                    </h1>

                    <p className="font-sans text-white/70 max-w-xl mx-auto mb-12 text-sm md:text-base leading-relaxed tracking-wide">
                        Redefining luxury hospitality across India and the UAE since 1981.
                    </p>

                    <div className="flex gap-6 justify-center">
                        <button className="px-10 py-4 bg-white rounded-full text-black font-sans uppercase tracking-[0.2em] text-xs font-bold hover:bg-black hover:text-white transition-all duration-300 hover:scale-105 active:scale-95">
                            Book Stay
                        </button>
                        <button className="px-10 py-4 border border-white/30 rounded-full text-white font-sans uppercase tracking-[0.2em] text-xs font-bold hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
                            Our Brands
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
            </motion.div>
        </section>
    );
}
