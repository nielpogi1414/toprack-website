import Link from "next/link";
import Image from "next/image";
import { ServiceHighlights } from "@/components/service-highlights";
import { ServiceExplorer } from "@/components/service-explorer";
import { BranchMapExplorer } from "@/components/branch-map-explorer";
import { promisePoints, serviceGroups } from "@/lib/site-content";
import { ScrollParallax, ScrollReveal } from "@/components/scroll-effects";

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="home-hero home-hero--immersive">
        <div className="home-hero__backdrop" aria-hidden="true">
          <Image
            src="/images/hero-snack-shelves.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="home-hero__layout">
          <div className="home-hero__content">
            <p className="eyebrow home-hero__eyebrow"><span>TOP RACK</span> / ALLIED MARKETING SERVICES</p>
            <h1>Passionate people.<br /><span>Powerful results.</span></h1>
            <p className="home-hero__summary">Merchandising, below-the-line marketing and retail support for consumer brands.</p>
            <div className="hero-actions">
              <Link href="/services" className="button button--primary">Explore our services</Link>
              <Link href="/contact" className="button button--text">Talk to our team</Link>
            </div>
            <a className="scroll-cue" href="#services">Discover TOP RACK <span aria-hidden="true">↓</span></a>
          </div>
          <aside className="home-hero__feature" aria-labelledby="home-hero-feature-title">
            <p className="home-hero__feature-label">IN-STORE EXECUTION</p>
            <h2 id="home-hero-feature-title">Services across the retail floor.</h2>
            <p className="home-hero__feature-intro">Explore TOP RACK’s published service areas.</p>
            <ul>
              {serviceGroups.map((group) => (
                <li key={group.slug}>
                  <Link href={`/services/${group.slug}`}>
                    <span>{group.title}</span>
                    <small>{group.intro}</small>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/services" className="home-hero__feature-link">View all services</Link>
          </aside>
        </div>
      </section>

      <section className="intro-band page-gutter" aria-labelledby="intro-title">
        <p className="eyebrow">WHO WE ARE</p>
        <ScrollReveal className="intro-band__content">
          <h2 id="intro-title">Work done where<br />shopping happens.</h2>
          <div>
            <p>TOP RACK works across product display, promotions and retail operations to support consumer brands in market.</p>
            <Link href="/about" className="text-link">Meet TOP RACK</Link>
          </div>
        </ScrollReveal>
      </section>

      <section className="services-section page-gutter" id="services" aria-labelledby="services-title">
        <ScrollReveal className="section-heading">
          <div><p className="eyebrow">What we do</p><h2 id="services-title">Made for the retail floor.</h2></div>
          <Link href="/services" className="text-link">All services</Link>
        </ScrollReveal>
        <ServiceHighlights />
        <ScrollReveal className="service-showcase" direction="left">
          <div className="service-showcase__intro">
            <p>On-the-ground support for merchandising, promotions and in-store operations.</p>
            <Link className="text-link" href="/services">View all services</Link>
          </div>
          <ServiceExplorer />
        </ScrollReveal>
      </section>

      <section className="promise-section page-gutter" aria-labelledby="promise-title">
        <ScrollReveal className="promise-section__intro" direction="left">
          <p className="eyebrow">The TOP RACK approach</p>
          <h2 id="promise-title">A promise in<br /><em>every detail.</em></h2>
          <p>TOP RACK’s published service commitments guide the work, from consistent execution to customer-focused service.</p>
          <Link href="/about#our-approach" className="text-link">How we work</Link>
        </ScrollReveal>
        <div className="promise-list">
          {promisePoints.map((point, index) => (
            <ScrollReveal as="article" className="promise-point" delay={index * 0.12} key={point.title}>
              <div className="promise-point__image" aria-hidden="true">
                <ScrollParallax>
                  <Image src={point.image} alt="" fill sizes="(max-width: 650px) 100vw, (max-width: 920px) 50vw, 25vw" loading="lazy" />
                </ScrollParallax>
              </div>
              <div className="promise-point__copy">
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="career-feature career-feature--editorial">
        <div className="career-feature__photo">
          <ScrollParallax>
            <Image src="/images/legacy/product-display.webp" alt="Organized grocery shelves along a supermarket aisle" fill sizes="(max-width: 920px) 100vw, 42vw" loading="lazy" />
          </ScrollParallax>
        </div>
        <ScrollReveal className="career-feature__content page-gutter" direction="right">
          <div className="career-feature__label"><span className="eyebrow">Careers at TOP RACK</span><span>PEOPLE / OPPORTUNITIES</span></div>
          <div className="career-feature__main">
            <h2>Build your career<br /><em>with TOP RACK.</em></h2>
            <div><p>Explore opportunities in merchandising and field marketing, and connect with TOP RACK about current roles.</p><Link href="/careers" className="button button--primary">Explore careers</Link></div>
          </div>
        </ScrollReveal>
      </section>

      <section className="closing-cta closing-cta--locations page-gutter">
        <div className="closing-cta__top">
          <ScrollReveal><p className="eyebrow">Start a conversation</p><h2>Let’s make your<br /><em>next move visible.</em></h2></ScrollReveal>
          <ScrollReveal className="closing-cta__action" direction="right"><p>Tell us what you’re looking to do in store. We’ll help you find the right place to start.</p><Link href="/contact" className="button button--primary">Contact TOP RACK</Link></ScrollReveal>
        </div>
        <BranchMapExplorer />
      </section>
    </main>
  );
}
