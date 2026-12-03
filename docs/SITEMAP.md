# Proposed Sitemap

Routes below are a planning proposal. Keep or redirect existing public paths based on analytics, link checking, and portal-owner confirmation. “Approval needed” means no replacement content or route should be treated as confirmed yet.

```text
/
├── about/
│   ├── company/                (overview and history)
│   ├── mission-and-values/     (mission, vision, values; approved copy)
│   └── coverage/               (locations and coverage; verified scope only)
├── services/
│   ├── merchandising/          (display/shelf; stock/replenishment)
│   ├── below-the-line/         (sampling; brand ambassadors; events/trade shows)
│   └── retail-support/         (bundling; merchandising blitz; data reporting)
├── clients-and-partners/        (optional; permission and copy approval needed)
│   └── stories/[slug]/          (optional; approved, evidence-backed case studies)
├── careers/
│   └── [role]/                  (current approved job descriptions)
├── news/                        (optional; confirm active editorial owner/source)
│   └── [slug]/
├── contact/                     (approved contact channels, locations, optional inquiry form)
├── training/                    (safe entry/redirect to the existing Training Portal)
├── search/                      (optional; add if approved content volume warrants it)
├── privacy/                     (publish only policy text approved for this site)
├── accessibility/               (proposed statement and contact route)
└── sitemap.xml                  (generated)
```

## Primary navigation proposal

`Services` · `About` · `Clients & Partners` (conditional) · `Careers` · `News` (conditional) · `Training Portal` · `Contact`

Use a clear contact action on desktop and mobile without hiding portal access. On mobile, use one accessible menu with the same destinations and nested service links.

## Existing route disposition to confirm

| Current public route | Proposed destination | Status |
| --- | --- | --- |
| `/` | `/` | Retain. |
| `/about-us/` | `/about/` | Redirect or retain alias after link/SEO review. |
| `/services/` | `/services/` | Retain. |
| `/clients-partners/` | `/clients-and-partners/` | Redirect or retain alias; page currently has placeholder copy and logo permissions are unknown. |
| `/careers/` | `/careers/` | Retain; verify active positions and application destination. |
| `/careers/merchandiser/` | `/careers/merchandiser/` or approved slug | Retain only while role is active; avoid stale job indexing. |
| `/contact-us/` | `/contact/` | Redirect or retain alias; revalidate contact details. |
| `/about-us/news-updates/` | `/news/` | Availability and content status unverified. |
| `/portal/` | `/training/` or existing path to portal | Preserve portal behavior; agree whether the path redirects, links out, or remains the portal endpoint. |

## Page template inventory

- **Home:** hero/value proposition, service entry points, approved proof/coverage, editorial feature if maintained, direct contact and careers/training routes.
- **About:** company overview, approved history, mission/vision/values, optional leadership content after consent and approval.
- **Services index/detail:** taxonomy, consistent service descriptions, proof and contact action.
- **Clients and partners:** approved logos and descriptive context; do not create case studies by inference.
- **Careers index/detail:** open/closed status, location/type, responsibilities, qualifications, application destination and privacy notice.
- **News index/detail:** date, author/source, category, publication state, image rights, share metadata.
- **Contact:** approved contact methods, locations and form; expose only data approved for public display.
- **Training handoff:** stable accessible link and status page only if needed; training content and identity remain in the current portal unless a separate project changes that boundary.
