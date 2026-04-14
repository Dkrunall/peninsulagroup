"use client";

import SectionHeading from "./SectionHeading";
import { motion } from "framer-motion";
import Image from "next/image";

const dining = [
    {
        title: "OPA Bar & Cafe",
        description: "Vibrant Mediterranean flavors and energy.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000",
    },
    {
        title: "Chopstix",
        description: "The finest Asian fusion cuisine.",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=1000",
    },
    {
        title: "Tipsy Tiger",
        description: "Bold drinks and wild nights.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000",
    },
    {
        title: "Mitron",
        description: "Where friends become family over great food.",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1000",
    },
];

export default function DiningSection() {
    return (
        <section id="dining" className="py-32 bg-white text-charcoal-900 relative overflow-hidden">
            <SectionHeading title="Culinary Journeys" eyebrow="Fine Dining" />

            {/* Decorative background element - Monochrome */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-charcoal-200/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {dining.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative h-[400px] overflow-hidden rounded-2xl cursor-pointer"
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            unoptimized
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />

                        <div className="absolute bottom-0 left-0 p-6 w-full">
                            <div className="border-l-2 border-charcoal-900 pl-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="font-serif text-2xl text-white">{item.title}</h3>
                                <p className="font-sans text-sm text-white/70 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{item.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
