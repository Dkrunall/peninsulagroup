"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-white text-charcoal-900 pt-32 pb-10 border-t border-charcoal-100 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top Section: Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-32">

                    {/* Brand Column */}
                    <div className="space-y-8">
                        <div className="w-12 h-12 bg-charcoal-900 text-white flex items-center justify-center font-serif text-2xl rounded-full">
                            P
                        </div>
                        <p className="font-sans text-sm text-charcoal-500 leading-relaxed max-w-xs">
                            Redefining luxury hospitality across India and the UAE since 1981. Crafting timeless experiences.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="space-y-8">
                        <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-charcoal-400">Explore</h4>
                        <ul className="space-y-4">
                            {['About Us', 'Our Journey', 'Careers', 'Press'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="font-serif text-2xl hover:text-charcoal-500 transition-colors block">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-8">
                        <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-charcoal-400">Sectors</h4>
                        <ul className="space-y-4">
                            {['Luxury Hotels', 'Fine Dining', 'Nightlife', 'Corporate'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="font-serif text-2xl hover:text-charcoal-500 transition-colors block">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-8">
                        <h4 className="font-sans text-xs uppercase tracking-[0.2em] font-bold text-charcoal-400">Connect</h4>
                        <ul className="space-y-4 font-sans text-sm text-charcoal-600">
                            <li>+971 4 123 4567</li>
                            <li>info@peninsulagroup.ae</li>
                            <li>Dubai, UAE</li>
                        </ul>
                        <div className="flex gap-4 pt-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <Link key={i} href="#" className="p-3 border border-charcoal-200 rounded-full hover:bg-charcoal-900 hover:text-white hover:border-charcoal-900 transition-all">
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Massive Typography Divider */}
                <div className="border-t border-charcoal-100 pt-20 relative">
                    {/* Scroll Top Button - Magnetic Position */}
                    <button
                        onClick={scrollToTop}
                        className="absolute right-0 top-0 -translate-y-1/2 bg-charcoal-900 text-white w-20 h-20 rounded-full flex items-center justify-center hover:scale-110 transition-transform hidden md:flex z-10"
                    >
                        <ArrowUp size={32} strokeWidth={1.5} />
                    </button>

                    <h1 className="font-serif text-[13vw] leading-[0.8] text-charcoal-900 tracking-tighter opacity-[0.03] select-none text-center mix-blend-multiply pointer-events-none absolute left-1/2 -translate-x-1/2 top-10 w-full">
                        PENINSULA
                    </h1>

                    {/* Bottom Bar */}
                    <div className="flex flex-col md:flex-row justify-between items-center mt-32 text-xs uppercase tracking-widest text-charcoal-400 gap-6 relative z-10">
                        <div className="flex gap-8">
                            <Link href="#" className="hover:text-charcoal-900 transition-colors">Privacy Policy</Link>
                            <Link href="#" className="hover:text-charcoal-900 transition-colors">Terms of Use</Link>
                        </div>
                        <div>
                            &copy; {new Date().getFullYear()} Peninsula Group.
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
}
