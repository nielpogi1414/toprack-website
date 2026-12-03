import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact TOP RACK Allied Marketing Services in Quezon City, Philippines.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero page-gutter page-hero--contact"><p className="eyebrow">Contact</p><h1>Let’s talk about<br /><em>what you need.</em></h1><p className="page-hero__summary">For service inquiries, partnerships or career questions, reach TOP RACK through its published company contact channels.</p></section>
      <section className="contact-layout page-gutter"><div className="contact-layout__intro"><p className="eyebrow">Main office</p><h2>Quezon City</h2><p>TOP RACK Allied Marketing Services</p><Link className="text-link" href="https://maps.google.com/?q=Unit+404+4th+Floor+Cinderella+Building+825+EDSA+Quezon+City" target="_blank">View on map</Link></div><div className="contact-details"><a href="tel:+6322382821"><span><Phone size={18} aria-hidden="true" /></span><div><small>Call</small><strong>+63 2 238 2821</strong></div></a><a href="mailto:info@toprack.com.ph"><span><Mail size={18} aria-hidden="true" /></span><div><small>Email</small><strong>info@toprack.com.ph</strong></div></a><div className="contact-details__address"><span><MapPin size={18} aria-hidden="true" /></span><div><small>Address</small><strong>Unit 404, 4th Floor, Cinderella Building<br />Brgy. South Triangle, EDSA<br />Quezon City, Philippines</strong></div></div></div></section>
      <section className="contact-bottom page-gutter"><div><p className="eyebrow">The next step</p><h2>Tell us a little<br />about your brief.</h2></div><div><p>Share the service you’re interested in and the best way to reach you. The public company inbox is listed below.</p><a className="button button--primary" href="mailto:info@toprack.com.ph?subject=TOP%20RACK%20service%20inquiry">Email TOP RACK</a></div></section>
    </main>
  );
}
