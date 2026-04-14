"use client";

import styles from "./ServiceCard.module.css";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
    title: string;
    description: string;
    imageSrc: string;
}

export default function ServiceCard({ title, description, imageSrc }: ServiceCardProps) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                {/* Using standard img tag if Next Image configuration is tricky with external URLs without setup, 
            but strictly Next Image is better. assuming placeholder domain allows it or using unoptimized for dev speed.
            Adding unoptimized prop to avoid configuration requirement for now.
        */}
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className={styles.image}
                    unoptimized
                />
            </div>
            <div className={styles.overlay} />
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <span className={styles.link}>
                    Explore <ArrowRight size={16} style={{ marginLeft: "8px" }} />
                </span>
            </div>
        </div>
    );
}
