"use client";

import SectionHeading from "./SectionHeading";
import BentoGrid from "./BentoGrid";

const clubs = [
    {
        title: "The Stables",
        description: "An iconic British gastropub experience with live music and rustic charm.",
        image: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&q=80&w=1000",
        className: "md:col-span-2 h-[500px]",
    },
    {
        title: "Rodeo Drive",
        description: "The all-American bar experience. Bull rides, beats, and bold flavors.",
        image: "https://images.unsplash.com/photo-1570519967268-07d0d8858db4?q=80&w=2069&auto=format&fit=crop",
        className: "md:col-span-1 h-[500px]",
    },
];

export default function ClubsSection() {
    return (
        <section id="clubs" className="py-32 bg-charcoal-50 text-charcoal-900">
            <SectionHeading title="Nightlife Redefined" eyebrow="Club & Bar" />
            <BentoGrid items={clubs} />
        </section>
    );
}
