# Project Requirements

**Status:** Proposed requirements for approval. Phase 1 is research and planning only.

## Goals

- Replace the current public presentation with a responsive, accessible, credible corporate website for TOP RACK Allied Marketing Services (TRAMS).
- Help prospective brand owners and retail organizations understand the approved service offering and contact the appropriate company team.
- Give candidates a clear route to current openings and preserve the existing Training Portal as a working separate system.
- Give authorized staff a manageable publishing path for approved services, corporate information, jobs, news, and contact details.
- Use Accenture as a reference for hierarchy, navigability, content presentation, and responsive craft while keeping TOP RACK's own identity and original content.

## Audiences and primary journeys

| Audience | Primary journey |
| --- | --- |
| Prospective client / brand or trade-marketing lead | Understand service fit → review verified coverage/proof → submit an inquiry or contact the right office. |
| Job candidate / field worker | Explore available roles → review accurate role details → apply through an approved application destination. |
| Existing trainee | Find and enter the existing Training Portal without losing its current authentication, links, or workflow. |
| Company content editor | Update approved corporate content, service descriptions, openings, news, and contact information through controlled CMS permissions. |

These audiences are inferred from the public site navigation and service/careers content. Confirm priority audience and desired lead/application workflow with company owners.

## Functional requirements

### Public experience

- Responsive global header with keyboard-operable desktop navigation and a compact mobile menu. Keep core destinations discoverable at all supported widths.
- Homepage with an approved value proposition, appropriate authentic photography, service overview, approved proof/coverage content, and direct contact/careers/training paths.
- About page that presents approved company overview, history, mission, vision, values, and people information.
- Service landing page with clear distinctions between merchandising, BTL marketing, and other approved services. Each service must have owner-approved description, scope, and inquiry path.
- Optional client/partner showcase and case studies only after client approval, brand/logo permission, verified content, and outcome evidence are provided.
- Careers page and job detail pages for current roles. Application form/provider and data handling must be chosen and approved before implementation.
- News/update listing and detail pages only if an editor and ongoing content source are confirmed.
- Contact page with approved channels and locations. A site inquiry form is proposed, subject to routing, privacy notice, spam controls, and an accountable recipient.
- Prominent Training Portal entry that preserves the current portal workflow. The public-site architecture must not replace, proxy, or change portal authentication without a separate approved migration plan.
- Site search is optional: include it only if approved content volume and user research support it; search must return useful results and be keyboard accessible.
- Utility footer with validated contact, social, policy, sitemap, careers, and portal links.

### Content management and operations

- Role-based publishing access for authenticated editors and administrators.
- Draft/review/publish workflow for claims, corporate pages, service detail, vacancies, and news.
- Media library with alt text, license/source, owner, and approval status tracked for each reusable asset.
- Preview before publication and revision history for material corporate claims and public contacts.
- Maintain redirects from existing public routes where routes change, especially `/about-us/`, `/services/`, `/clients-partners/`, `/careers/`, `/contact-us/`, `/about-us/news-updates/`, and the portal entry. Confirm exact URL behavior before launch.

## Content integrity rules

- Reuse only text and claims that the company approves for the new site. Existing public statements are not automatically verified or approved for reuse.
- Do not create statistics, client outcomes, customer testimonials, client relationships, awards, geographic reach, job availability, staff profiles, or certifications.
- Use original photography or imagery with documented rights and consent. Do not present AI-labelled placeholders as real employees, clients, stores, or company work.
- Keep proof points tied to a source, owner, measurement definition, date, and approval status.
- Clearly label any CMS placeholder content in preview and prevent it from publishing until reviewed.

## Non-functional requirements

### Responsive behavior

Design and validate explicitly at viewport widths 320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 pixels. Requirements:

- No horizontal page overflow at 320 px; text, navigation, forms, and controls remain usable.
- Mobile navigation supports open, close, nested groups, Escape, focus placement/return, and visible active state.
- Editorial imagery and text retain hierarchy without clipping or forced desktop-width carousels.
- Forms use appropriately sized touch targets and remain understandable with zoom and software keyboards.
- At tablet widths, navigation changes at a deliberately selected breakpoint rather than crowding links.
- At wide widths, content measure is capped and whitespace is preserved rather than stretching paragraphs edge to edge.

### Accessibility

- Target WCAG 2.2 AA for public templates and key journeys.
- Semantic landmarks, one descriptive H1 per page, logical heading levels, skip links, and meaningful link/button names.
- Keyboard operation and visible focus for menus, disclosures, carousel controls, form fields, and media controls.
- Announce dynamic content changes appropriately; provide text alternatives and never rely on color alone.
- Meet text/non-text contrast requirements; validate color pairs against the approved palette.
- Respect `prefers-reduced-motion`; avoid auto-advancing content by default, and provide controls if any motion is used.
- Captions/transcripts for meaningful video and suitable alt text for informative imagery; decorative imagery is ignored by assistive technology.
- Accessible form labels, inline error descriptions, error summary where useful, and success confirmation.

### Performance

- Set field goals at p75 for Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, measured for representative mobile and desktop traffic after launch.
- Prioritize HTML and primary image delivery; use responsive AVIF/WebP where supported, explicit dimensions, lazy-load below-the-fold imagery, and avoid shipping large autoplay video by default.
- Keep third-party scripts to approved, necessary integrations and evaluate their consent/performance impact.
- Use server rendering or static generation for public content and cache/revalidate published pages predictably.
- Establish budgets and monitoring for route-level JavaScript, image payloads, and runtime errors during implementation.

### SEO and discoverability

- Unique title, description, canonical URL, semantic page structure, and share metadata for public routes.
- XML sitemap, robots rules, clean URLs, breadcrumbs where appropriate, and correct redirect/canonical handling.
- Structured data only where details are verified (such as Organization, LocalBusiness/office, JobPosting, and Article) and compliant with search engine requirements.
- Index public corporate content; prevent private portal content and preview/draft routes from indexing.
- Preserve useful legacy links and validate broken links before launch.

### Security and privacy

- Enforce HTTPS, secure headers, least-privilege CMS roles, strong admin authentication, managed secrets, dependency updates, and protected backups.
- Validate and sanitize form inputs server-side; add rate limiting and bot/spam protection without blocking assistive technology.
- Minimize collected personal data. Document purpose, retention, access, routing, processors, and user notice for contact and job applications.
- Do not place portal credentials or private training data in the public website CMS. Keep portal access and identity controls within its existing approved system.
- Review analytics/cookies and any consent manager with the company's privacy/legal owners before enabling them.

## Acceptance criteria for future implementation

- Every approved sitemap route has reviewed copy, an owner, a mobile layout, metadata, and a working destination.
- All nine target viewport widths render without clipped content or horizontal overflow; keyboard/mobile navigation and primary contact/careers/training flows work.
- Content claims, logos, photographs, staff details, and vacancies have documented approvals and sources.
- Accessibility, performance, SEO, privacy/security, and redirect checks are completed before launch; open issues have an owner and accepted disposition.
- Training Portal links to the verified current entry point and a separate smoke-check with its owner confirms existing behavior remains available.
