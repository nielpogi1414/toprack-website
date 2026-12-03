# Proposed Architecture

**Status:** Initial local implementation follows this proposal. Hosting, database provisioning, media storage, delivery providers, and operational ownership are still undecided.

## System outline

```text
Public browser
    │ HTTPS
    ▼
Next.js App Router (TypeScript, Tailwind, server-rendered public pages)
    ├── Payload CMS API / admin (editor roles and preview workflow)
    ├── PostgreSQL (CMS content and publishing state)
    ├── Approved media storage/CDN
    ├── Contact delivery provider (to be selected; no secrets in the browser)
    └── Existing Training Portal (separate origin/auth/workflow until reviewed)
```

This separates public content delivery from the existing portal, keeps the website portable, and avoids coupling training authentication to a new CMS. Provider and hosting decisions remain open.

## Suggested repository structure

```text
src/
├── app/
│   ├── (site)/
│   │   ├── page.tsx
│   │   ├── about/...
│   │   ├── services/...
│   │   ├── clients-and-partners/...
│   │   ├── careers/...
│   │   ├── news/...
│   │   ├── contact/...
│   │   ├── training/page.tsx
│   │   ├── search/page.tsx
│   │   ├── privacy/page.tsx
│   │   └── accessibility/page.tsx
│   ├── api/contact/route.ts
│   ├── sitemap.ts
│   ├── robots.ts
│   └── layout.tsx
├── components/
│   ├── site-header/ (desktop nav, mobile menu, focus management)
│   ├── site-footer/
│   ├── navigation/ (menu groups, breadcrumbs)
│   ├── content/ (editorial feature, service list, story feature)
│   ├── forms/ (contact, validation and success/error states)
│   ├── media/ (responsive image/video and controls)
│   └── ui/ (button, disclosure, input, link; accessible primitives)
├── lib/ (CMS queries, schema validation, security, metadata, redirects)
├── styles/ (design tokens, global styles)
└── payload/ (Payload configuration, collections, access rules)
```

Folder boundaries are a starting point, not a required final code layout.

## Content model proposal

- **Pages:** title, slug, summary, SEO fields, typed page blocks, locale, draft/published state, owner and review metadata.
- **Services:** service family, name, summary, approved detail, audience, optional evidence, CTA, image reference, alt text, publication state.
- **Stories / partners (conditional):** client permission, partner name/logo, approved summary, evidence source, publication/expiry date, approval record.
- **Jobs:** title, slug, location, employment type, role description, qualifications, application URL/provider, opening/closing date, status and owner.
- **News:** title, slug, summary, body blocks, author/byline, publish date, image/source rights, category and SEO fields.
- **Locations/contact channels:** public office label, address, verified channel, display consent, map reference and last-confirmed date.
- **Media:** file, format/size, alt text, caption, source/license, talent/property releases, creator, editorial owner, approved use and expiry.
- **Global settings:** logo variants, primary CTA destinations, social links, footer policy links, portal URL, SEO defaults and locale settings.
- **Contact submissions:** minimal fields, consent/notice version, timestamp, destination state and retention/delete policy. Retain only if the company approves the process and lawful basis.

Use Payload access controls for draft/editor/admin permissions. Record claim-level review metadata for numerical claims, customer proof, locations, personnel, and employment status.

## Rendering and integration choices

- Use Next.js server components for public content-first pages; add client components only for interactive menus, disclosures, search, and optional carousels.
- Render crawlable page content server-side; selectively revalidate on CMS publish. Avoid an entirely client-rendered corporate site.
- Keep imagery in a managed, rights-tracked asset library. Use Next image sizing and formats after source dimensions and licensing are confirmed.
- Configure a central redirects map for legacy routes and keep the portal handoff as a deliberate external/internal route, not an accidental rewrite.
- Contact handling should use a server route, validation, rate limiting, bot protection, and an approved secure delivery destination. No job application or contact data should be stored without a retention owner.
- Add analytics and consent controls only after the legal/privacy owners select and approve them.

## Environment, deployment, and operations

- Separate local/development, staging, and production environments with distinct credentials and databases.
- Store secrets in the hosting environment or managed secret store; never commit `.env` secrets.
- Apply PostgreSQL migrations and backups with documented recovery steps; restrict production admin access.
- Set operational ownership for CMS upgrades, Next.js security updates, dependency scanning, availability monitoring, error reporting, and content review.
- Decide hosting and media delivery before implementation; stack compatibility and cost are not yet validated.

## Training Portal preservation boundary

The existing Training Portal link is a required legacy dependency. Do not move its database, rewrite login, reverse proxy it, alter identity settings, or import training records during this project without explicit scope, owner access, and an approved migration plan. Phase 2 should confirm the current destination and run a link-only continuity check with the portal owner; public-site planning alone does not validate its internal behavior.
