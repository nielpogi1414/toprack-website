export type Service = {
  title: string;
  slug: string;
  group: string;
  short: string;
  description: string;
  details: string[];
};

export const serviceGroups = [
  {
    title: "Merchandising",
    slug: "merchandising",
    intro: "Product presentation and stock support for retail environments.",
    services: [
      {
        title: "Product display & shelf management",
        slug: "product-display",
        group: "Merchandising",
        short: "Organized, planogram-aligned product displays and shelf standards.",
        description:
          "TOP RACK's published service information describes support for product placement, shelf organization, planogram alignment and point-of-sale materials.",
        details: [
          "Product display and shelf organization",
          "Planogram and brand presentation support",
          "Point-of-sale material placement",
        ],
      },
      {
        title: "Inventory & stock replenishment",
        slug: "inventory-replenishment",
        group: "Merchandising",
        short: "Field support for stock visibility and replenishment needs.",
        description:
          "The current TOP RACK services page describes monitoring stock levels, supporting replenishment and reporting field observations to help teams respond to store needs.",
        details: [
          "Stock-level monitoring",
          "Shelf and stockroom replenishment support",
          "Field observations and reporting",
        ],
      },
    ],
  },
  {
    title: "Below-the-line marketing",
    slug: "below-the-line",
    intro: "Direct brand experiences and in-market promotional activity.",
    services: [
      {
        title: "Product sampling & selling",
        slug: "sampling-selling",
        group: "Below-the-line marketing",
        short: "In-person product engagement and sampling support.",
        description:
          "TOP RACK's published service information describes product sampling and selling activities supported by trained promoters.",
        details: ["Product sampling", "Consumer engagement", "In-store selling support"],
      },
      {
        title: "Brand ambassadors",
        slug: "brand-ambassadors",
        group: "Below-the-line marketing",
        short: "People representing a brand in consumer-facing settings.",
        description:
          "The current company site describes brand ambassador services for in-store and promotional work, including communicating product messages and engaging with customers.",
        details: ["In-store brand representation", "Promotional-period support", "Customer engagement"],
      },
      {
        title: "Events & trade shows",
        slug: "events-trade-shows",
        group: "Below-the-line marketing",
        short: "Staffing and event execution support for launches and trade activity.",
        description:
          "The current TOP RACK services page describes event and trade show support, including staffing, setup, logistics and consumer engagement activities.",
        details: ["Product launches", "Trade show staffing and setup", "Consumer activation support"],
      },
    ],
  },
  {
    title: "Retail support",
    slug: "retail-support",
    intro: "Additional services connected to retail operations and campaigns.",
    services: [
      {
        title: "In-store & warehouse bundling",
        slug: "bundling",
        group: "Retail support",
        short: "Product kitting and bundling for promotional requirements.",
        description:
          "The current company site describes in-store and warehouse bundling for promotional packs, gift sets and multipacks.",
        details: ["Promotional pack assembly", "Kitting and multipacks", "Retail-ready preparation"],
      },
      {
        title: "Merchandising blitz",
        slug: "merchandising-blitz",
        group: "Retail support",
        short: "Coordinated merchandising activity for focused rollouts.",
        description:
          "TOP RACK's published description presents merchandising blitz work as coordinated field activity for product launches, seasonal displays and other retail initiatives.",
        details: ["Launch and seasonal execution", "Display setup support", "Coordinated field activity"],
      },
      {
        title: "Data reporting",
        slug: "data-reporting",
        group: "Retail support",
        short: "Field observations organized into reports for client teams.",
        description:
          "The current TOP RACK services page describes field reporting on stock, shelf share, competitor activity, display compliance and sales performance.",
        details: ["Stock and shelf observations", "Display compliance reporting", "Field activity summaries"],
      },
    ],
  },
];

export type OfficeLocation = {
  name: string;
  type: "Main office" | "Branch office" | "Satellite office";
  address: string;
};

// Public office addresses from TOP RACK's published Contact Us page.
export const officeLocations: OfficeLocation[] = [
  {
    name: "Quezon City",
    type: "Main office",
    address: "Unit 404, 4th Floor, Cinderella Building, 825 EDSA, Quezon City",
  },
  {
    name: "Cebu",
    type: "Branch office",
    address: "Unit 8, Lumapas Townhouse, 636 L. Jayme Street, Maguikay, Mandaue City",
  },
  {
    name: "Laguna",
    type: "Satellite office",
    address: "Block 28, Lot 12, Platinum Street, Calamba Park Place, Barangay Makiling, Calamba, Laguna",
  },
  {
    name: "Tarlac",
    type: "Satellite office",
    address: "Block 18, Lot 32, Magiting Street, Fiesta Communities, Matatalaib, Tarlac",
  },
  {
    name: "Annex · Quezon City",
    type: "Satellite office",
    address: "24 Real Estate Street, GSIS Village, Barangay Sangandaan, Project 8, Quezon City",
  },
  {
    name: "Iloilo",
    type: "Branch office",
    address: "Unit 1, Building V, Jamerlan Apartment, Jereos Street, La Paz, Iloilo City",
  },
  {
    name: "Bacolod",
    type: "Satellite office",
    address: "Dr. C3, Silos Apartment, corner San Juan–Rosario Street, Barangay 14, Bacolod City, Negros Occidental 6100",
  },
  {
    name: "Cagayan de Oro",
    type: "Branch office",
    address: "Block 13, Lot 4, Phase 2, NHA Kauswagan, Cagayan de Oro City",
  },
  {
    name: "Dipolog",
    type: "Satellite office",
    address: "Purok Bularan, Crossing Surf, Magsaysay Street, Miputak, Dipolog City",
  },
  {
    name: "Davao",
    type: "Branch office",
    address: "234 Solar Street, GSIS Matina, Davao City",
  },
];

export const services: Service[] = serviceGroups.flatMap((group) =>
  group.services.map((service) => ({ ...service })),
);

export const promisePoints = [
  {
    title: "Direction & consistency",
    description:
      "A clear merchandising direction helps teams follow product placement and visibility standards.",
    image: "/images/legacy/promise-direction.webp",
    imageAlt: "A supermarket aisle with organized product displays",
  },
  {
    title: "Reliability & timeliness",
    description:
      "The company describes on-time service and reporting as part of its commitment to clients.",
    image: "/images/legacy/promise-reliability.webp",
    imageAlt: "Colleagues placing their hands together in a team huddle",
  },
  {
    title: "Visibility",
    description:
      "Merchandising activity supports product presence and display visibility in selling areas.",
    image: "/images/legacy/promise-visibility.webp",
    imageAlt: "A store worker arranging products on a supermarket shelf",
  },
  {
    title: "Customer-focused service",
    description: "Service is framed around clients, trade channels and the customers they serve.",
    image: "/images/legacy/promise-customer-service.webp",
    imageAlt: "A store worker assisting a customer in a supermarket aisle",
  },
];

export const primaryNavigation = [
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
];
