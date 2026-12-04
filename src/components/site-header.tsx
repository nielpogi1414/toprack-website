"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { BrandLockup } from "@/components/brand-lockup";
import { serviceGroups, services } from "@/lib/site-content";

type OpenPanel = "services" | "about" | null;
type NavTone = "dark" | "light";

function colorLuminance(color: string) {
  const channels = color.match(/[\d.]+/g)?.map(Number);
  if (!channels || channels.length < 3 || (channels[3] ?? 1) < 0.12) return null;
  const linear = channels.slice(0, 3).map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function getSurfaceLuminance(element: Element | null) {
  let current = element;
  while (current && current !== document.documentElement) {
    const styles = window.getComputedStyle(current);
    const color = colorLuminance(styles.backgroundColor);
    if (color !== null) return color;

    if (styles.backgroundImage !== "none") {
      const gradientColors = styles.backgroundImage.match(/rgba?\([^)]*\)/g) ?? [];
      const luminances = gradientColors.map(colorLuminance).filter((value): value is number => value !== null);
      if (luminances.length) return luminances.reduce((sum, value) => sum + value, 0) / luminances.length;
    }

    current = current.parentElement;
  }
  return colorLuminance(window.getComputedStyle(document.body).backgroundColor) ?? 1;
}

const searchablePages = [
  { title: "About TOP RACK", description: "Company overview, history and values.", href: "/about" },
  { title: "Clients / Partners", description: "TOP RACK’s valued clients and strategic partners.", href: "/clients-partners" },
  { title: "Careers", description: "Learn about working with TOP RACK.", href: "/careers" },
  { title: "Contact", description: "Reach the TOP RACK team.", href: "/contact" },
  { title: "Training Portal", description: "Open the existing training portal.", href: "/portal/" },
  ...services.map((service) => ({
    title: service.title,
    description: service.short,
    href: `/services/${service.slug}`,
  })),
];

export function SiteHeader() {
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [navTone, setNavTone] = useState<NavTone>("dark");
  const headerRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchPanelRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const syncState = () => {
      const next = window.scrollY > 36;
      setIsScrolled((current) => current === next ? current : next);

      const header = headerRef.current;
      if (!header) return;

      const rect = header.getBoundingClientRect();
      const sampleY = Math.max(1, Math.min(window.innerHeight - 1, rect.top + rect.height / 2));
      const samples = [0.12, 0.5, 0.88].map((position) =>
        document.elementsFromPoint(window.innerWidth * position, sampleY)
          .find((sample) => !header.contains(sample)) ?? null,
      );

      const darkSurfaces = samples.filter((sample) => getSurfaceLuminance(sample) < 0.42).length;
      const nextTone: NavTone = darkSurfaces >= 2 ? "dark" : "light";
      setNavTone((current) => current === nextTone ? current : nextTone);
    };

    const scheduleSync = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(syncState);
    };

    syncState();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, []);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return searchablePages.slice(0, 5);
    return searchablePages.filter((item) =>
      `${item.title} ${item.description}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  useEffect(() => {
    if (!searchOpen) return;
    searchRef.current?.focus();
    return () => searchTriggerRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    mobileMenuRef.current?.querySelector<HTMLElement>("a, button, summary")?.focus();
    return () => mobileTriggerRef.current?.focus();
  }, [mobileOpen]);

  useEffect(() => {
    if (!searchOpen && !mobileOpen && !openPanel) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setOpenPanel(null);
        return;
      }
      if (event.key === "Tab" && (searchOpen || mobileOpen)) {
        const container = searchOpen ? searchPanelRef.current : mobileMenuRef.current;
        const focusable = Array.from(container?.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([disabled]), summary") ?? []);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, mobileOpen, openPanel]);

  const closeNavigation = () => {
    setOpenPanel(null);
    setMobileOpen(false);
  };

  return (
    <header ref={headerRef} data-nav-tone={navTone} className={`site-header${isScrolled ? " is-scrolled" : ""}`} onMouseLeave={() => setOpenPanel(null)}>
      <div className="site-header__inner page-gutter">
        <BrandLockup inverse />

        <nav className="desktop-nav" aria-label="Primary navigation">
          <button
            className={`nav-trigger${openPanel === "services" ? " is-open" : ""}`}
            type="button"
            aria-expanded={openPanel === "services"}
            aria-controls="services-menu"
            onClick={() => setOpenPanel(openPanel === "services" ? null : "services")}
          >
            Services <ChevronDown size={15} aria-hidden="true" />
          </button>
          <button
            className={`nav-trigger${openPanel === "about" ? " is-open" : ""}`}
            type="button"
            aria-expanded={openPanel === "about"}
            aria-controls="about-menu"
            onClick={() => setOpenPanel(openPanel === "about" ? null : "about")}
          >
            About <ChevronDown size={15} aria-hidden="true" />
          </button>
          <Link href="/clients-partners">Clients / Partners</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/portal/" className="nav-training">Training Portal</Link>
          <Link href="/contact" className="nav-contact">Contact</Link>
          <button className="icon-button nav-search" type="button" aria-label="Search the site" onClick={(event) => { searchTriggerRef.current = event.currentTarget; setSearchOpen(true); }}>
            <Search size={19} aria-hidden="true" />
          </button>
        </nav>

        <div className="mobile-actions">
          <button className="icon-button" type="button" aria-label="Search the site" onClick={(event) => { searchTriggerRef.current = event.currentTarget; setSearchOpen(true); }}>
            <Search size={19} aria-hidden="true" />
          </button>
          <button ref={mobileTriggerRef} className="icon-button" type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {openPanel === "services" && (
        <div className="mega-menu" id="services-menu">
          <div className="mega-menu__inner page-gutter">
            <div className="mega-menu__intro">
              <span className="eyebrow">What we do</span>
              <h2>Services for the retail floor.</h2>
              <Link className="text-link" href="/services" onClick={closeNavigation}>Explore all services</Link>
            </div>
            {serviceGroups.map((group) => (
              <section className="mega-menu__group" key={group.slug}>
                <Link className="mega-menu__heading" href={`/services/${group.slug}`} onClick={closeNavigation}>{group.title}</Link>
                {group.services.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeNavigation}>{service.title}</Link>
                ))}
              </section>
            ))}
          </div>
        </div>
      )}

      {openPanel === "about" && (
        <div className="mega-menu" id="about-menu">
          <div className="mega-menu__inner mega-menu__inner--about page-gutter">
            <div className="mega-menu__intro">
              <span className="eyebrow">About TOP RACK</span>
              <h2>People, purpose and retail work.</h2>
              <Link className="text-link" href="/about" onClick={closeNavigation}>Meet the company</Link>
            </div>
            <section className="mega-menu__group" aria-label="Company information">
              <span className="mega-menu__heading">The company</span>
              <Link href="/about#company-story" onClick={closeNavigation}>Our history</Link>
              <Link href="/about#mission-vision" onClick={closeNavigation}>Mission and vision</Link>
              <Link href="/about#our-approach" onClick={closeNavigation}>Our approach</Link>
            </section>
            <section className="mega-menu__group" aria-label="Next steps">
              <span className="mega-menu__heading">Take the next step</span>
              <Link href="/services" onClick={closeNavigation}>Explore services</Link>
              <Link href="/careers" onClick={closeNavigation}>Explore careers</Link>
              <Link href="/contact" onClick={closeNavigation}>Contact TOP RACK</Link>
            </section>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-menu" id="mobile-navigation" ref={mobileMenuRef} role="dialog" aria-label="Site navigation" aria-modal="true">
          <nav aria-label="Mobile navigation" className="mobile-menu__links">
            <Link href="/services" className="mobile-menu__major" onClick={closeNavigation}>Services</Link>
            <div className="mobile-menu__service-list">
              {serviceGroups.map((group) => (
                <details key={group.slug}>
                  <summary>{group.title}<ChevronDown size={16} aria-hidden="true" /></summary>
                  <div className="mobile-menu__nested">
                    {group.services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeNavigation}>{service.title}</Link>)}
                  </div>
                </details>
              ))}
            </div>
            <Link className="mobile-menu__major" href="/about" onClick={closeNavigation}>About</Link>
            <Link className="mobile-menu__major" href="/clients-partners" onClick={closeNavigation}>Clients / Partners</Link>
            <Link className="mobile-menu__major" href="/careers" onClick={closeNavigation}>Careers</Link>
            <Link className="mobile-menu__major" href="/portal/" onClick={closeNavigation}>Training Portal</Link>
            <Link className="mobile-menu__major" href="/contact" onClick={closeNavigation}>Contact</Link>
          </nav>
        </div>
      )}

      {searchOpen && (
        <div className="search-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
          <section className="search-panel" ref={searchPanelRef} role="dialog" aria-modal="true" aria-labelledby="search-heading">
            <div className="search-panel__top">
              <span className="eyebrow" id="search-heading">Search TOP RACK</span>
              <button className="icon-button" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={20} aria-hidden="true" /></button>
            </div>
            <label className="search-field">
              <Search size={22} aria-hidden="true" />
              <span className="sr-only">Search services and pages</span>
              <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What are you looking for?" />
              <kbd>ESC</kbd>
            </label>
            <p className="search-panel__label">{query.trim() ? `${results.length} results` : "Suggested pages"}</p>
            <ul className="search-results">
              {results.map((result) => (
                <li key={result.href + result.title}>
                  <Link href={result.href} onClick={() => { setSearchOpen(false); setQuery(""); }}>
                    <span><strong>{result.title}</strong><small>{result.description}</small></span>
                  </Link>
                </li>
              ))}
              {results.length === 0 && <li className="search-empty">No matching pages. Try a service name or browse all services.</li>}
            </ul>
          </section>
        </div>
      )}
    </header>
  );
}
