import type { Metadata } from "next";
import Link from "next/link";
import { serviceGroups } from "@/lib/site-content";
import { ServiceLink } from "@/components/service-link";
import { ServicesExperience } from "@/components/services-experience";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore TOP RACK merchandising, below-the-line marketing and retail support services.",
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="inner-page">
      <ServicesExperience />
      <section className="service-directory page-gutter" aria-label="Complete service directory">
        <div className="service-directory__title"><p className="eyebrow">Complete directory</p><h2>Every service,<br />in one place.</h2></div>
        {serviceGroups.map((group) => (
          <section className="service-directory__group" key={group.slug}>
            <div className="service-directory__head"><div><p className="eyebrow">Service area</p><h2>{group.title}</h2><p>{group.intro}</p><Link className="text-link" href={`/services/${group.slug}`}>About this area</Link></div></div>
            <div className="service-directory__items">{group.services.map((service) => <ServiceLink key={service.slug} service={service} />)}</div>
          </section>
        ))}
      </section>
      <section className="simple-cta page-gutter"><div><p className="eyebrow">Contact</p><h2>Tell us what service<br />you need.</h2></div><Link href="/contact" className="button button--primary">Talk to TOP RACK</Link></section>
    </main>
  );
}
