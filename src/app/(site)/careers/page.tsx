import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore career opportunities in merchandising and field marketing with TOP RACK.",
};

export default function CareersPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="career-hero page-gutter"><p className="eyebrow">Careers at TOP RACK</p><h1>Make the work<br /><em>visible.</em></h1><p>Merchandising is people work. It takes care, consistency and a good eye for the details that help a brand show up in store.</p><Link href="/contact" className="button button--light">Ask about opportunities</Link></section>
      <section className="careers-content page-gutter"><div><p className="eyebrow">Roles in the field</p><h2>A closer look at the work.</h2></div><div><p>The current company site includes a Merchandiser role description covering product presentation, stock monitoring, promotion support, field reporting and store relationships.</p><p>Vacancy status and the application process can change. Contact TOP RACK to confirm what is currently available.</p><Link className="text-link" href="/contact">Get in touch</Link></div></section>
      <section className="careers-steps page-gutter"><article><h3>Explore</h3><p>Learn about the work and the skills different roles call for.</p></article><article><h3>Ask</h3><p>Confirm current openings, requirements and application instructions.</p></article><article><h3>Connect</h3><p>Reach the team through the published company contact channel.</p></article></section>
    </main>
  );
}
