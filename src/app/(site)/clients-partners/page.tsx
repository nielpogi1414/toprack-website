import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clients / Partners",
  description: "The clients and strategic partners featured on TOP RACK’s public website.",
};

const clientsAndPartners = [
  { name: "Cosmetics Asia Corporation", src: "https://toprack.com.ph/wp-content/uploads/Cosmetics-Asia-Corporation.jpg" },
  { name: "Cindrella", src: "https://toprack.com.ph/wp-content/uploads/Cindrella.jpg" },
  { name: "Bounty", src: "https://toprack.com.ph/wp-content/uploads/Bounty.png" },
  { name: "GIDCI", src: "https://toprack.com.ph/wp-content/uploads/GIDCI_PNG-removebg-preview.png" },
  { name: "PRIFOOD", src: "https://toprack.com.ph/wp-content/uploads/PRIFOOD.png" },
  { name: "CIMA Scents", src: "https://toprack.com.ph/wp-content/uploads/CIMA-Scents.jpg" },
  { name: "Pet One", src: "https://toprack.com.ph/wp-content/uploads/Pet-One-1920x1920.webp" },
  { name: "CDO", src: "https://toprack.com.ph/wp-content/uploads/CDO-Logo.png" },
  { name: "Bounty Fresh", src: "https://toprack.com.ph/wp-content/uploads/Bounty-Fresh-Logo.png" },
  { name: "Wellmade Manufacturing Corp", src: "https://toprack.com.ph/wp-content/uploads/Wellmade-Manufacturing-Corp.jpg" },
];

export default function ClientsPartnersPage() {
  return (
    <main id="main-content" className="inner-page clients-partners-page">
      <section className="partners-intro page-gutter" aria-labelledby="clients-partners-title">
        <p className="eyebrow">Clients <span aria-hidden="true">|</span> Partners</p>
        <div className="partners-intro__content">
          <h1 id="clients-partners-title">Our valued clients and <em>strategic partners.</em></h1>
          <p>A selection of organizations featured on TOP RACK’s public website.</p>
        </div>
      </section>

      <section className="partners-showcase page-gutter" aria-label="TOP RACK clients and partners">
        <div className="partners-showcase__heading">
          <h2>Client and partner logos</h2>
          <p>Hover over a logo to take a closer look.</p>
        </div>
        <ul className="partner-dock">
          {clientsAndPartners.map((client, index) => (
            <li className="partner-dock__item" key={client.name}>
              <span className="sr-only">{String(index + 1).padStart(2, "0")}. </span>
              <span className="partner-dock__icon">
                {/* Source logo provided by TOP RACK’s existing public website. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={client.src} alt={client.name} loading="lazy" />
              </span>
              <span className="partner-dock__label">{client.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
