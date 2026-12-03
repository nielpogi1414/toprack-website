"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { serviceGroups } from "@/lib/site-content";

const fieldImage = {
  src: "https://toprack.com.ph/wp-content/uploads/IMG20261022091726.webp",
  alt: "TOP RACK field team during a store visit",
};

export function ServicesExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeGroup = serviceGroups[activeIndex];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = activeIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (activeIndex + 1) % serviceGroups.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (activeIndex - 1 + serviceGroups.length) % serviceGroups.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = serviceGroups.length - 1;
    else return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    document.getElementById(`service-area-tab-${nextIndex}`)?.focus();
  };

  return (
    <>
      <section className="services-scene page-gutter">
        <div className="services-scene__copy">
          <p className="eyebrow">Services / TOP RACK</p>
          <h1>Retail marketing<br />and merchandising.</h1>
          <p className="services-scene__summary">
            TOP RACK’s published services span product display and stock support, in-market brand activity, and additional retail operations.
          </p>
          <a className="services-scene__cue" href="#service-areas">
            <span>Explore service areas</span><ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="services-scene__visual">
          <img src={fieldImage.src} alt={fieldImage.alt} fetchPriority="high" />
          <span className="services-scene__photo-note">TOP RACK / IN THE FIELD</span>
          <span className="services-scene__index" aria-hidden="true">01—03</span>
        </div>
        <div className="services-scene__baseline" aria-hidden="true"><span /></div>
      </section>

      <section className="service-journey page-gutter" id="service-areas" aria-labelledby="service-journey-title">
        <div className="service-journey__heading">
          <p className="eyebrow">Explore by service area</p>
          <h2 id="service-journey-title">The right work,<br /><em>in the right place.</em></h2>
          <p>Choose an area to see the services TOP RACK currently publishes.</p>
        </div>
        <div className="service-journey__body">
          <div className="service-journey__tabs" role="tablist" aria-label="Service areas" aria-orientation="vertical">
            {serviceGroups.map((group, index) => (
              <button
                className={`service-journey__tab${activeIndex === index ? " is-active" : ""}`}
                id={`service-area-tab-${index}`}
                key={group.slug}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls="service-area-panel"
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={handleTabKeyDown}
              >
                <span className="service-journey__number">0{index + 1}</span>
                <span>{group.title}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="service-journey__panel" id="service-area-panel" role="tabpanel" aria-labelledby={`service-area-tab-${activeIndex}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeGroup.slug}
                className="service-journey__panel-content"
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 0.72, 0.25, 1] }}
              >
                <p className="eyebrow">Service area / 0{activeIndex + 1}</p>
                <h3>{activeGroup.title}</h3>
                <p className="service-journey__intro">{activeGroup.intro}</p>
                <div className="service-journey__list">
                  {activeGroup.services.map((service, index) => (
                    <Link className="service-journey__item" href={`/services/${service.slug}`} key={service.slug}>
                      <span className="service-journey__item-number">0{index + 1}</span>
                      <span><strong>{service.title}</strong><small>{service.short}</small></span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
                <Link className="service-journey__all" href={`/services/${activeGroup.slug}`}>Explore {activeGroup.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="service-journey__progress" aria-hidden="true">
          {serviceGroups.map((group, index) => <span className={activeIndex === index ? "is-active" : ""} key={group.slug} />)}
        </div>
      </section>
    </>
  );
}
