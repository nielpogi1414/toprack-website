import Image from "next/image";

const photos = [
  {
    src: "/images/toprack-field-visit.webp",
    alt: "TOP RACK field team during a store visit",
    caption: "Out in the field",
    width: 1920,
    height: 1440,
  },
  {
    src: "/images/toprack-store-team.webp",
    alt: "TOP RACK team gathered in a supermarket aisle",
    caption: "In the aisle",
    width: 854,
    height: 641,
  },
  {
    src: "/images/toprack-team-event.webp",
    alt: "TOP RACK team at a company basketball event",
    caption: "Team life",
    width: 1920,
    height: 1440,
  },
];

export function CompanyGallery() {
  return (
    <section className="company-gallery page-gutter" aria-labelledby="company-gallery-title">
      <div className="company-gallery__heading">
        <p className="eyebrow">TOP RACK / IN THE FIELD</p>
        <h2 id="company-gallery-title">People behind the work.</h2>
      </div>
      <div className="company-gallery__grid">
        {photos.map((photo) => (
          <figure className="company-gallery__item" key={photo.src}>
            <div className="company-gallery__image">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 650px) 100vw, (max-width: 920px) 50vw, 38vw"
                loading="lazy"
              />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
