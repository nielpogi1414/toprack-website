"use client";

import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { officeLocations } from "@/lib/site-content";

export function BranchMapExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedLocation = officeLocations[selectedIndex];
  const mapQuery = encodeURIComponent(selectedLocation.address);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;
  const mapPageUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <section className="branch-map" aria-labelledby="branch-map-title">
      <div className="branch-map__heading">
        <div>
          <p className="eyebrow">Our offices</p>
          <h3 id="branch-map-title">Find TOP RACK locations.</h3>
        </div>
        <p>Select an office to view its location on the map.</p>
      </div>

      <div className="branch-map__layout">
        <div className="branch-map__locations" aria-label="TOP RACK office locations">
          {officeLocations.map((location, index) => (
            <button
              type="button"
              className={`branch-map__location${selectedIndex === index ? " is-active" : ""}`}
              aria-label={`Show map for ${location.name}, ${location.type}`}
              aria-pressed={selectedIndex === index}
              key={location.name}
              onClick={() => setSelectedIndex(index)}
            >
              <MapPin size={17} aria-hidden="true" />
              <span>
                <strong>{location.name}</strong>
                <small>{location.type}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="branch-map__detail" aria-live="polite">
          <div className="branch-map__address">
            <div>
              <p className="eyebrow">{selectedLocation.type}</p>
              <h4>{selectedLocation.name}</h4>
              <p>{selectedLocation.address}</p>
            </div>
            <a href={mapPageUrl} target="_blank" rel="noreferrer">
              Open in Google Maps <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
          <iframe
            key={selectedLocation.name}
            className="branch-map__frame"
            src={mapEmbedUrl}
            title={`Google Map for TOP RACK ${selectedLocation.name} ${selectedLocation.type}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
