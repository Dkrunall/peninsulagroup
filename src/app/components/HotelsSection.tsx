"use client";

import SectionHeading from "./SectionHeading";
import BentoGrid from "./BentoGrid";

const hotels = [
    {
        title: "Marco Polo Hotel",
        description: "One of the longest-operating hotels in the Emirates. A testament to timeless hospitality and heritage.",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000",
        className: "md:col-span-2 md:row-span-2 h-[600px]",
    },
    {
        title: "President Hotel",
        description: "A landmark of comfort and luxury in the bustling heart of Dubai.",
        image: "https://images.unsplash.com/photo-1571896349842-6e53ce416860?auto=format&fit=crop&q=80&w=1000",
        className: "md:col-span-1 h-[290px]",
    },
    {
        title: "Peninsula Grand",
        description: "Experience the pinnacle of our hospitality group with world-class amenities.",
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=1000",
        className: "md:col-span-1 h-[290px]",
    },
];

export default function HotelsSection() {
    return (
        <section id="hotels" className="py-32 bg-white">
            <SectionHeading title="Stay Exquisite" eyebrow="Our Hotels" />
            <BentoGrid items={hotels} />
        </section>
    );
}
