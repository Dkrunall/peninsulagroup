"use client";

import { useRef, useState, useEffect } from "react";
import SectionHeading from "./SectionHeading";
import { motion } from "framer-motion";

const milestones = [
    { year: "1981", title: "Golden Wheel", location: "Mumbai", description: "The humble beginning that started it all." },
    { year: "1989", title: "Peninsula Restaurant", location: "Sion, Mumbai", description: "Expanding our culinary footprint in Mumbai." },
    { year: "1992", title: "Canary Restaurant", location: "Dubai - First Int'l Venture", description: "Our first step into the global market." },
    { year: "1996", title: "The President Hotel", location: "Dubai", description: "Establishing a landmark in Dubai hospitality." },
    { year: "2006", title: "Peninsula Grand Hotel", location: "Mumbai", description: "A flagship luxury property in the heart of Mumbai." },
    { year: "2012", title: "The Stables", location: "Dubai", description: "Redefining British pub culture in Dubai." },
    { year: "2016", title: "Marco Polo Hotel", location: "Dubai", description: "A historic hotel blending heritage with modernity." },
    { year: "2018", title: "Mitron", location: "Andheri, Mumbai", description: "A hip community bar concept." },
    { year: "2023", title: "Azule & Vamos", location: "Goa", description: "Expanding to India's party capital." },
    { year: "2026", title: "Do and Co.", location: "Dubai (Upcoming)", description: "The future of luxury dining." },
];

export default function MilestoneTimeline() {
    const [width, setWidth] = useState(0);
    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (carouselRef.current) {
            setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
        }
    }, []);

    return (
        <section id="milestones" className="py-32 bg-charcoal-50 overflow-hidden">
            <div className="px-6 md:px-20 mb-12">
                <SectionHeading title="Decades of Growth" eyebrow="Our Journey" />
                <p className="text-sm text-charcoal-400 uppercase tracking-widest mt-4 flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-charcoal-300" /> Drag to explore <span className="w-8 h-[1px] bg-charcoal-300" />
                </p>
            </div>

            <motion.div ref={carouselRef} className="cursor-grab active:cursor-grabbing overflow-hidden pl-6 md:pl-20 py-10 -my-10">
                <motion.div
                    drag="x"
                    dragConstraints={{ right: 0, left: -width }}
                    whileTap={{ cursor: "grabbing" }}
                    className="flex gap-16"
                >
                    {milestones.map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex-shrink-0 w-[300px] md:w-[400px] group select-none pointer-events-auto relative mt-12"
                        >
                            {/* Timeline Line & Dot - Absolute positioned to float above */}
                            <div className="absolute -top-10 left-0 w-[120%] flex items-center">
                                {/* The Dot - Monochrome */}
                                <div className="w-3 h-3 rounded-full bg-charcoal-900 ring-4 ring-charcoal-100 z-10 shrink-0" />
                                {/* The Line */}
                                <div className="h-[2px] bg-charcoal-100 w-full" />
                            </div>

                            {/* Year */}
                            <div className="text-8xl font-serif text-charcoal-900/10 group-hover:text-charcoal-900/20 transition-colors duration-500 mb-6">
                                {item.year}
                            </div>

                            {/* Content */}
                            <div className="relative pr-8">
                                <h3 className="text-3xl font-serif text-charcoal-900 mb-2">
                                    {item.title}
                                </h3>

                                <p className="font-sans text-xs font-bold text-charcoal-500 uppercase tracking-widest mb-4">
                                    {item.location}
                                </p>

                                <p className="font-sans text-sm text-charcoal-900/70 leading-relaxed font-medium">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                    {/* Spacer */}
                    <div className="w-[50px] flex-shrink-0" />
                </motion.div>
            </motion.div>
        </section>
    );
}
