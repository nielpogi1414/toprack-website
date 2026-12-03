"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { serviceGroups } from "@/lib/site-content";

export function ServiceExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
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
    document.getElementById(`service-tab-${nextIndex}`)?.focus();
  };

  return (
    <section className="service-explorer" aria-label="Explore TOP RACK services">
      <div className="service-explorer__header">
        <p className="eyebrow">Services</p>
        <span>Choose a service area</span>
      </div>
      <div className="service-explorer__tabs" role="tablist" aria-label="Service areas" aria-orientation="vertical">
        {serviceGroups.map((group, index) => (
          <button
            key={group.slug}
            id={`service-tab-${index}`}
            className={`service-explorer__tab${activeIndex === index ? " is-active" : ""}`}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls="service-panel"
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={handleTabKeyDown}
          >
            <span className="service-explorer__number">0{index + 1}</span>
            <span>{group.title}</span>
            <span className="service-explorer__arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="service-explorer__panel" id="service-panel" key={activeGroup.slug} role="tabpanel" aria-labelledby={`service-tab-${activeIndex}`}>
        <p>{activeGroup.intro}</p>
        <ul>
          {activeGroup.services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`}>{service.title}</Link>
            </li>
          ))}
        </ul>
        <Link className="service-explorer__all" href={`/services/${activeGroup.slug}`}>Explore {activeGroup.title}</Link>
      </div>
    </section>
  );
}
