import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceGroups, services } from "@/lib/site-content";
import { ServiceLink } from "@/components/service-link";
import { getCmsService } from "@/lib/cms";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...serviceGroups.map(({ slug }) => ({ slug })), ...services.map(({ slug }) => ({ slug }))];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getCmsService(slug) ?? services.find((item) => item.slug === slug);
  const group = serviceGroups.find((item) => item.slug === slug);
  return { title: service?.title ?? group?.title ?? "Service" };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const fallbackService = services.find((item) => item.slug === slug);
  const service = await getCmsService(slug) ?? fallbackService;
  const group = serviceGroups.find((item) => item.slug === slug);
  if (!service && !group) notFound();

  if (group) {
    return (
      <main id="main-content" className="inner-page">
        <section className="page-hero page-gutter"><Link href="/services" className="back-link">All services</Link><p className="eyebrow">Service area</p><h1>{group.title}<br /><em>at TOP RACK.</em></h1><p className="page-hero__summary">{group.intro}</p></section>
        <section className="service-detail-list page-gutter"><div><p className="eyebrow">Explore this area</p><h2>Services in focus.</h2></div><div>{group.services.map((item) => <ServiceLink key={item.slug} service={item} />)}</div></section>
        <section className="simple-cta page-gutter"><div><p className="eyebrow">For your next brief</p><h2>Let’s talk about<br />what would work.</h2></div><Link href="/contact" className="button button--primary">Contact us</Link></section>
      </main>
    );
  }

  const siblings = services.filter((item) => item.group === service!.group && item.slug !== service!.slug);
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero page-gutter"><Link href="/services" className="back-link">All services</Link><p className="eyebrow">{service!.group}</p><h1>{service!.title.split(" & ").length > 1 ? <>{service!.title.split(" & ")[0]} &amp;<br /><em>{service!.title.split(" & ")[1]}</em></> : <>{service!.title}<br /><em>with TOP RACK.</em></>}</h1><p className="page-hero__summary">{service!.short}</p></section>
      <section className="service-detail-intro page-gutter"><p className="eyebrow">The service</p><div><h2>In-store work,<br />made more considered.</h2><p>{service!.description}</p><ul className="service-detail-bullets">{service!.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><Link className="button button--primary" href="/contact">Discuss this service</Link></div></section>
      {siblings.length > 0 && <section className="related-services page-gutter"><div className="section-heading"><div><p className="eyebrow">More in {service!.group}</p><h2>Related services.</h2></div><Link className="text-link" href={`/services/${service!.group === "Merchandising" ? "merchandising" : service!.group === "Retail support" ? "retail-support" : "below-the-line"}`}>Explore service area</Link></div><div>{siblings.map((item) => <ServiceLink key={item.slug} service={item} />)}</div></section>}
    </main>
  );
}
