import Link from "next/link";
import { HeroGallery } from "@/components/hero-gallery";
import { ServiceExplorer } from "@/components/service-explorer";
import { promisePoints } from "@/lib/site-content";

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="home-hero home-hero--immersive">
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__eyebrow"><span>TOP RACK</span> / ALLIED MARKETING SERVICES</p>
          <h1>Passionate people.<br /><span>Powerful results.</span></h1>
          <p className="home-hero__summary">Merchandising, below-the-line marketing and retail support for consumer brands.</p>
          <div className="hero-actions">
            <Link href="/services" className="button button--primary">Explore our services</Link>
            <Link href="/contact" className="button button--text">Talk to our team</Link>
          </div>
          <a className="scroll-cue" href="#services">Discover TOP RACK <span aria-hidden="true">↓</span></a>
        </div>
        <div className="home-hero__visual"><HeroGallery /></div>
      </section>

      <section className="intro-band page-gutter" aria-labelledby="intro-title">
        <p className="eyebrow">WHO WE ARE</p>
        <div className="intro-band__content">
          <h2 id="intro-title">Work done where<br />shopping happens.</h2>
          <div>
            <p>TOP RACK works across product display, promotions and retail operations to support consumer brands in market.</p>
            <Link href="/about" className="text-link">Meet TOP RACK</Link>
          </div>
        </div>
      </section>

      <section className="services-section page-gutter" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <div><p className="eyebrow">What we do</p><h2 id="services-title">Made for the retail floor.</h2></div>
          <Link href="/services" className="text-link">All services</Link>
        </div>
        <div className="service-showcase">
          <div className="service-showcase__intro">
            <p>On-the-ground support for merchandising, promotions and in-store operations.</p>
            <Link className="text-link" href="/services">View all services</Link>
          </div>
          <ServiceExplorer />
        </div>
      </section>

      <section className="promise-section page-gutter" aria-labelledby="promise-title">
        <div className="promise-section__intro">
          <p className="eyebrow">The TOP RACK approach</p>
          <h2 id="promise-title">A promise in<br /><em>every detail.</em></h2>
          <p>TOP RACK’s published service commitments guide the work, from consistent execution to customer-focused service.</p>
          <Link href="/about#our-approach" className="text-link">How we work</Link>
        </div>
        <div className="promise-list">
          {promisePoints.map((point) => (
            <article className="promise-point" key={point.title}>
              <div><h3>{point.title}</h3><p>{point.description}</p></div><span className="promise-point__line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="career-feature">
        <div className="career-feature__photo">
          <img src="https://toprack.com.ph/wp-content/uploads/20260602_185752.webp" alt="TOP RACK colleagues at a company basketball event" loading="lazy" />
        </div>
        <div className="career-feature__content page-gutter">
          <div className="career-feature__label"><span className="eyebrow">Careers at TOP RACK</span><span>PEOPLE / OPPORTUNITIES</span></div>
          <div className="career-feature__main">
            <h2>Build your career<br />with TOP RACK.</h2>
            <div><p>Explore opportunities in merchandising and field marketing, and connect with TOP RACK about current roles.</p><Link href="/careers" className="button button--light">Explore careers</Link></div>
          </div>
        </div>
      </section>

      <section className="closing-cta page-gutter">
        <div><p className="eyebrow">Start a conversation</p><h2>Let’s make your<br /><em>next move visible.</em></h2></div>
        <div className="closing-cta__action"><p>Tell us what you’re looking to do in store. We’ll help you find the right place to start.</p><Link href="/contact" className="button button--primary">Contact TOP RACK</Link></div>
      </section>
    </main>
  );
}
