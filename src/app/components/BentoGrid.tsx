"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

interface BentoItem {
    title: string;
    description: string;
    image: string;
    className?: string; // For spanning rows/cols
}

interface BentoGridProps {
    items: BentoItem[];
    dark?: boolean;
}

export default function BentoGrid({ items, dark = false }: BentoGridProps) {
    const cardBg = dark ? "bg-charcoal-900 border-charcoal-900" : "bg-charcoal-50 border-charcoal-100";
    const textColor = dark ? "text-white" : "text-charcoal-900";
    const descColor = dark ? "text-white/60" : "text-charcoal-900/60";

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto px-6">
            {items.map((item, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className={clsx(
                        "group relative overflow-hidden rounded-3xl border backdrop-blur-sm transition-all duration-700 hover:scale-[1.03]",
                        cardBg,
                        item.className ? item.className : "min-h-[400px]"
                    )}
                >
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            unoptimized
                        />
                        <div className={clsx(
                            "absolute inset-0 bg-gradient-to-t transition-opacity duration-300",
                            dark ? "from-black/90 via-black/20 to-transparent" : "from-black/80 via-transparent to-transparent"
                        )} />
                    </div>

                    <div className="relative z-10 h-full flex flex-col justify-end p-8">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h3 className={`font-serif text-3xl mb-2 ${textColor}`}>{item.title}</h3>
                            <p className={`font-sans text-sm line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 ${descColor}`}>
                                {item.description}
                            </p>
                            <button className="flex items-center gap-2 text-charcoal-900 text-xs uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                Explore <ArrowUpRight size={14} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
