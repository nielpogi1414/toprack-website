import type { Metadata } from "next";
import Link from "next/link";
import { CompanyGallery } from "@/components/company-gallery";
import { promisePoints } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about TOP RACK Allied Marketing Services, its history and its approach to merchandising.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero page-gutter">
        <p className="eyebrow">About TOP RACK</p>
        <h1>People make<br /><em>the point of difference.</em></h1>
        <p className="page-hero__summary">A merchandising and allied marketing services company with a long-standing connection to the FMCG and retail environment.</p>
      </section>
      <section className="about-story page-gutter" id="company-story" aria-labelledby="history-title">
        <div><p className="eyebrow">Our history</p></div>
        <div className="about-story__body"><h2 id="history-title">A legacy shaped by the work.</h2><p>TOP RACK’s published company story traces its roots to a family legacy in merchandising and trade marketing, with a focus on below-the-line services tailored to client needs.</p><p>Today, the company describes its work as helping products stay visible, properly stocked and aligned with brand standards across modern and traditional trade channels.</p><Link className="text-link" href="/services">Explore the services</Link></div>
      </section>
      <CompanyGallery />
      <section className="mission-section page-gutter" id="mission-vision" aria-labelledby="mission-title">
        <div className="mission-section__headline"><p className="eyebrow">What guides us</p><h2 id="mission-title">SMART by design.</h2><p>The company uses SMART to describe its approach: Strategic, Measurable, Adaptable, Reliable and Timely.</p></div>
        <div className="smart-letters" aria-label="Strategic, Measurable, Adaptable, Reliable and Timely">
          {[ ["S","Strategic"],["M","Measurable"],["A","Adaptable"],["R","Reliable"],["T","Timely"] ].map(([letter, word]) => <div key={letter}><strong>{letter}</strong><span>{word}</span></div>)}
        </div>
      </section>
      <section className="values-section page-gutter" id="our-approach">
        <div className="section-heading"><div><p className="eyebrow">Our approach</p><h2>What clients can expect.</h2></div><p className="section-heading__aside">The following service principles are drawn from TOP RACK’s public company information.</p></div>
        <div className="values-grid">{promisePoints.map((point) => <article key={point.title}><h3>{point.title}</h3><p>{point.description}</p></article>)}</div>
      </section>
      <section className="mission-vision page-gutter">
        <article><p className="eyebrow">Our mission</p><h2>To be the leading provider of merchandising solutions.</h2><p>TOP RACK states its mission as delivering impactful, efficient and innovative merchandising and below-the-line services.</p></article>
        <article><p className="eyebrow">Our vision</p><h2>To lead the merchandising industry.</h2><p>The company’s published vision focuses on SMART, innovative, client-focused solutions and creating lasting value through technology, collaboration and excellence.</p></article>
      </section>
      <section className="simple-cta page-gutter"><div><p className="eyebrow">Work with us</p><h2>Let’s talk about<br />what you need in store.</h2></div><Link href="/contact" className="button button--primary">Get in touch</Link></section>
    </main>
  );
}
