"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ScrollParallax, useScrollReplay } from "@/components/scroll-effects";

const MotionLink = motion.create(Link);

const highlights = [
  {
    category: "MERCHANDISING",
    title: "Product Display & Shelf Management",
    description: "Thoughtful placement keeps products visible and shelves in order.",
    href: "/services/product-display",
    src: "/images/legacy/product-display.webp",
    alt: "Well-stocked supermarket shelves along a retail aisle",
  },
  {
    category: "BRAND ACTIVATION",
    title: "Below the Line Marketing",
    description: "Sampling and in-store activity bring brands into the shopper’s path.",
    href: "/services/sampling-selling",
    src: "/images/legacy/btl-sampling.webp",
    alt: "A product sampling activity with shoppers in a supermarket",
  },
  {
    category: "RETAIL OPERATIONS",
    title: "In-Store & Warehouse Bundling",
    description: "Retail-ready promotional bundles prepared for store and warehouse.",
    href: "/services/bundling",
    src: "/images/legacy/warehouse-bundling.webp",
    alt: "Rows of bundled products prepared in a warehouse",
  },
];

export function ServiceHighlights() {
  return (
    <div className="service-story" aria-label="Featured TOP RACK services">
      {highlights.map((item, index) => <ServiceHighlight item={item} index={index} key={item.title} />)}
    </div>
  );
}

function ServiceHighlight({ item, index }: { item: (typeof highlights)[number]; index: number }) {
  const { initial, controls, onViewportEnter } = useScrollReplay({ direction: "up", delay: index * 0.13 });

  return (
    <MotionLink
      className={`service-story__item${index === 0 ? " service-story__item--lead" : " service-story__item--support"}`}
      href={item.href}
      initial={initial}
      animate={controls}
      onViewportEnter={onViewportEnter}
      viewport={{ once: false, amount: 0.18, margin: "0px 0px -8% 0px" }}
    >
      <div className="service-photo-card__image">
        <ScrollParallax>
          <Image src={item.src} alt={item.alt} fill sizes="(max-width: 650px) 100vw, (max-width: 920px) 50vw, 60vw" loading="lazy" />
        </ScrollParallax>
      </div>
      <div className="service-story__copy">
        <span className="service-story__category">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <span className="service-story__link">Explore service</span>
      </div>
    </MotionLink>
  );
}
