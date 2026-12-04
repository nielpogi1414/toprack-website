"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const fieldPhotos = [
  {
    src: "/images/toprack-field-visit.webp",
    alt: "TOP RACK field team during a store visit",
    label: "Store visit",
  },
  {
    src: "/images/toprack-store-team.webp",
    alt: "TOP RACK group gathered in a supermarket aisle",
    label: "In the aisle",
  },
  {
    src: "/images/toprack-team-event.webp",
    alt: "TOP RACK team at a company basketball event",
    label: "Team life",
  },
];

export function HeroGallery() {
  const [activeIndex, setActiveIndex] = useState(1);
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const activePhoto = fieldPhotos[activeIndex];
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  const photoDrift = useTransform(scrollYProgress, [0, 1], [18, -18]);

  const moveSlide = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + fieldPhotos.length) % fieldPhotos.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveSlide(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveSlide(1);
    }
  };

  return (
    <div className="hero-gallery" aria-label="TOP RACK team photographs" onKeyDown={handleKeyDown}>
      <div className="hero-gallery__frame" ref={frameRef}>
        <motion.div
          className="hero-gallery__scroll-layer"
          style={reducedMotion ? undefined : { y: photoDrift }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={activePhoto.alt}
              fetchPriority="high"
              initial={reducedMotion ? false : { opacity: 0, scale: 1.035, x: 14 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 1.015, x: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </motion.div>
      </div>
      <div className="hero-gallery__caption">
        <span>TOP RACK / {activePhoto.label.toUpperCase()}</span>
        <span>{String(activeIndex + 1).padStart(2, "0")} / {String(fieldPhotos.length).padStart(2, "0")}</span>
      </div>
      <div className="hero-gallery__controls" role="group" aria-label="Browse team photographs">
        <button type="button" className="hero-gallery__step" aria-label="Previous photo" onClick={() => moveSlide(-1)}><ChevronLeft size={16} aria-hidden="true" /> Previous</button>
        <div>
          {fieldPhotos.map((photo, index) => (
            <button
              type="button"
              key={photo.src}
              className={index === activeIndex ? "is-active" : ""}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              {photo.label}
            </button>
          ))}
        </div>
        <button type="button" className="hero-gallery__step" aria-label="Next photo" onClick={() => moveSlide(1)}>Next <ChevronRight size={16} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
