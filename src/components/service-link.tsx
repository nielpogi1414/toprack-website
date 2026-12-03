import Link from "next/link";
import type { Service } from "@/lib/site-content";

export function ServiceLink({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="service-link">
      <span className="service-link__body"><span className="service-link__group">{service.group}</span><strong>{service.title}</strong><small>{service.short}</small></span>
    </Link>
  );
}
