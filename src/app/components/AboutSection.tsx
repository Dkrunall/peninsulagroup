import SectionHeading from "./SectionHeading";
import Image from "next/image";

export default function AboutSection() {
    return (
        <section id="about" className="py-32 bg-white text-charcoal-900 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

                {/* Text Content */}
                <div>
                    <div className="mb-8 text-left">
                        <SectionHeading title="A Legacy of Excellence" eyebrow="Since 1981" />
                    </div>

                    <div className="space-y-6 text-lg text-charcoal-900/80 font-sans leading-relaxed">
                        <p>
                            Founded by visionary <strong>K.R. Shetty</strong>, Peninsula Hospitality Group began its journey with a humble restaurant venture in Mumbai in 1980. Over four decades, we have evolved into a hospitality powerhouse with a portfolio of over <strong>35 luxury and upscale economy brands</strong> across India and the UAE.
                        </p>
                        <p>
                            We expanded into the UAE market in 1992, establishing iconic landmarks like the <strong>Marco Polo Hotel</strong> and <strong>The President Hotel</strong>. today, our legacy stands on a foundation of innovation, customer satisfaction, and international standards.
                        </p>
                        <blockquote className="border-l-4 border-charcoal-900 pl-6 italic text-charcoal-900/60 my-8">
                            "To constantly redefine hospitality through an innovative approach focused on customer satisfaction and international standards."
                        </blockquote>
                    </div>
                </div>

                {/* Image Placeholder */}
                <div className="relative h-[600px] w-full bg-charcoal-100 rounded-lg overflow-hidden group">
                    <div className="absolute inset-0 bg-charcoal-900/5 mix-blend-multiply z-10" />
                    {/* In a real scenario, we would use the generate_image tool or a real asset here. 
                        For now, a stylish placeholder gradient/pattern. */}
                    <div className="absolute inset-0 bg-gradient-to-br from-charcoal-50 to-charcoal-200" />
                    <div className="absolute inset-0 flex items-center justify-center text-charcoal-300">
                        <span className="font-serif text-9xl opacity-20">1981</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
