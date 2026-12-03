"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const fieldPhotos = [
  {
    src: "https://toprack.com.ph/wp-content/uploads/IMG20261022091726.webp",
    alt: "TOP RACK field team during a store visit",
    label: "Store visit",
  },
  {
    src: "https://toprack.com.ph/wp-content/uploads/viber_image_2026-10-23_11-52-03-178.webp",
    alt: "TOP RACK group gathered in a supermarket aisle",
    label: "In the aisle",
  },
  {
    src: "https://toprack.com.ph/wp-content/uploads/20260602_185752.webp",
    alt: "TOP RACK team at a company basketball event",
    label: "Team life",
  },
];

export function HeroGallery() {
  const [activeIndex, setActiveIndex] = useState(1);
  const reducedMotion = useReducedMotion();
  const activePhoto = fieldPhotos[activeIndex];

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
      <div className="hero-gallery__frame">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={activePhoto.src}
            src={activePhoto.src}
            alt={activePhoto.alt}
            fetchPriority="high"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25, ease: "easeOut" }}
          />
        </AnimatePresence>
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
