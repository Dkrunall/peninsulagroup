"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
    title: string;
    eyebrow?: string;
    dark?: boolean;
}

export default function SectionHeading({ title, eyebrow, dark = false }: SectionHeadingProps) {
    const textColor = dark ? "text-white" : "text-charcoal-950";
    const eyebrowColor = "text-charcoal-500";

    return (
        <div className="text-center mb-20 relative px-4">
            {eyebrow && (
                <motion.span
                    className={`block font-sans text-sm tracking-[0.2em] uppercase ${eyebrowColor} mb-3`}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    {eyebrow}
                </motion.span>
            )}
            <motion.h2
                className={`font-serif text-5xl md:text-7xl font-light ${textColor}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                {title}
            </motion.h2>
            <motion.div
                className="h-[1px] bg-charcoal-900 mx-auto mt-8"
                initial={{ width: 0 }}
                whileInView={{ width: 60 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
            />
        </div>
    );
}
