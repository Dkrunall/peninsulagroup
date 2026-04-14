"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Milestones", href: "#milestones" },
    { name: "Brands", href: "#brands", hasDropdown: true },
    { name: "Careers", href: "#careers" },
    { name: "Contact", href: "#contact" },
];

// Flat list for horizontal scroll
const allBrands = [
    "Peninsula Grand Hotel", "Opa! Bar & Cafe", "Peninsula Redpine", "The Stables", "Marco Polo Hotel", "Chopstix",
    "Mitron", "High Spirit", "Cowboys", "Rodeo Drive", "Kovalam", "The Cult",
    "Roots", "Cocoamaya", "The Scene", "Roofberries", "President Hotel", "Café Crema",
    "The Tipsy Tiger", "Azule", "Echo", "Vamos", "Peninsula Restaurant", "Polo Chef",
    "Kitakits", "Peninsula Del Mar", "Kori Rotti", "Waikiki", "China Gate", "Squisito Pizzeria",
    "Great Indian Biryani", "Coconut", "Bluff", "Sushilicious", "Do & Co", "Ibn Battuta Gate"
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dragConstraint, setDragConstraint] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Effect to calculate drag constraints
    useEffect(() => {
        // Rough calculation or we can rely on a large negative number if visual width isn't critical.
        // Let's do a simple calculation: (itemWidth + gap) * count
        // Each item approx 200px + 16px gap = 216px using 'w-[200px] gap-4'
        const totalWidth = allBrands.length * 216;
        // Visible width is now fixed at ~850px (rounded container)
        setDragConstraint(-(totalWidth - (typeof window !== 'undefined' ? 850 : 850)));
    }, []);

    return (
        <>
            <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 pointer-events-none">
                <nav
                    className={`relative pointer-events-auto flex justify-between items-center transition-all duration-500 ease-out border ${scrolled
                        ? "w-auto min-w-[300px] px-12 py-4 bg-white/80 backdrop-blur-xl border-white/20 shadow-lg text-charcoal-900 rounded-full gap-12 mt-4"
                        : "w-[90%] max-w-7xl px-8 py-6 bg-transparent border-transparent text-white rounded-none mt-0"
                        }`}
                >
                    {/* Logo */}
                    <Link href="/" className="relative z-50 group">
                        <span className={`font-serif text-2xl tracking-widest uppercase font-bold transition-colors ${scrolled ? 'text-charcoal-900' : 'text-white'}`}>
                            P
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className={`hidden md:flex items-center gap-10 ${scrolled ? 'text-charcoal-900' : 'text-white'}`}>
                        {navItems.map((item) => (
                            <div key={item.name} className={`group/nav ${item.hasDropdown ? 'static' : 'relative'}`}>
                                <Link
                                    href={item.href}
                                    className="font-sans text-xs uppercase tracking-[0.2em] hover:opacity-50 transition-opacity flex items-center gap-1 font-medium"
                                >
                                    {item.name}
                                    {item.hasDropdown && <ChevronDown size={10} />}
                                </Link>

                                {/* Mega Dropdown - Draggable Brand Strip */}
                                {item.hasDropdown && (
                                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-300 transform translate-y-2 group-hover/nav:translate-y-0 w-full">

                                        <div className="bg-white/90 backdrop-blur-2xl rounded-[30px] py-8 px-6 shadow-2xl border border-white/40 relative overflow-hidden">

                                            {/* Drag Instruction */}
                                            <div className="absolute top-4 right-6 flex items-center gap-2 text-[8px] uppercase tracking-widest text-charcoal-400 pointer-events-none z-10">
                                                <span>Drag</span>
                                                <div className="w-4 h-[1px] bg-charcoal-300" />
                                            </div>

                                            {/* Draggable Strip using motion.div */}
                                            <div className="cursor-grab active:cursor-grabbing overflow-hidden">
                                                <motion.div
                                                    drag="x"
                                                    dragConstraints={{ right: 0, left: dragConstraint }}
                                                    whileTap={{ cursor: "grabbing" }}
                                                    className="flex gap-4 min-w-max"
                                                >
                                                    {allBrands.map((brand, i) => (
                                                        <div key={i} className="w-[180px] aspect-[2.5/1] flex items-center justify-center p-2 rounded-xl bg-white/50 hover:bg-white transition-all group/brand cursor-pointer border border-transparent hover:border-black/5 hover:shadow-lg select-none">
                                                            <span className="font-serif text-center text-xs leading-tight text-charcoal-700 group-hover/brand:text-black group-hover/brand:scale-105 transition-all">
                                                                {brand}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Action Button */}
                    <div className="hidden md:block">
                        <Link
                            href="#contact"
                            className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest transition-all duration-300 font-medium ${scrolled
                                ? 'bg-charcoal-900 text-white hover:bg-black'
                                : 'bg-white text-black hover:bg-white/90'
                                }`}
                        >
                            Enquire
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className={`md:hidden z-50 ${scrolled ? 'text-charcoal-900' : 'text-white'}`}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </nav>
            </div>

            {/* Mobile Overlay - CSS Transition */}
            <div
                className={`fixed inset-0 z-40 bg-white flex flex-col justify-center items-center text-charcoal-900 transition-all duration-700 ${isOpen ? "opacity-100 pointer-events-auto clip-circle-full" : "opacity-0 pointer-events-none clip-circle-0"
                    }`}
                style={{ clipPath: isOpen ? "circle(150% at 100% 0)" : "circle(0% at 100% 0)" }}
            >
                <div className="flex flex-col gap-8 text-center">
                    {navItems.map((item, idx) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={`font-serif text-5xl hover:opacity-50 transition-all duration-500 transform ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                            style={{ transitionDelay: `${idx * 100}ms` }}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
