# Implementation Roadmap

**Phase 1 complete. Phase 2 implementation in progress.** A local Next.js and Payload foundation and first public page templates are in the workspace. No production deployment or live TOP RACK website change has been made. Content and brand approvals remain required before public launch.

## Phase 1 — Research and planning (complete)

- Inspect public Accenture reference and TOP RACK pages.
- Capture reference desktop, tablet, and phone views; document verified behaviors and inspection limits.
- Inventory public company pages, services, assets, and linked workflows.
- Produce requirements, sitemap, architecture, design direction, and implementation sequence.

**Complete:** six planning documents created in `docs/`.

## Phase 2 — Approval and discovery closure

Before coding:

1. Approve the sitemap, page priority, audiences, and primary conversion route.
2. Provide official brand guide, vector/master logo and approved variants, colors/fonts, and approved authentic image library with usage/release metadata. The owner-provided raster logo is now used in the local header and footer.
3. Verify company legal/name formatting, history, mission/vision/values, locations, coverage, public contacts, service scopes, and every numerical claim.
4. Decide whether client/partner logos, named customers, case studies, and testimonials may be published; provide written approvals and evidence.
5. Confirm current job openings, application owner/provider, role and data retention process; decide whether News is maintained and by whom.
6. Identify Training Portal owner, canonical URL, current access model, and permitted link/check procedure. Keep its existing implementation out of scope unless separately approved.
7. Select hosting, database, media storage, email/contact routing, analytics/consent approach, CMS roles, privacy/security owner, and operational support plan.
8. Approve page copy/content model and editorial sign-off workflow.

**Current status:** the project owner approved moving ahead. Remaining business inputs listed above are launch blockers; the implementation uses public company information conservatively until those inputs are confirmed.

## Phase 3 — Foundation and design system

- Initialize the approved Next.js/TypeScript/Tailwind/Payload/PostgreSQL implementation in a separate approved Phase 2 scope.
- Establish environments, migrations, environment variable handling, baseline security, shared layout, tokens, typography, responsive header/footer, and accessible UI primitives.
- Add CMS content models, access rules, drafts, preview, media rights fields, and redirect management.

**Current status:** foundation started locally. The site shell, responsive navigation, static templates, service content model, Payload admin configuration, PostgreSQL adapter, and draft-oriented collections are in the workspace. A database connection and approved visual assets are still missing.

## Phase 4 — Public content templates

- Implement Home, About, Services, Contact, Careers and job detail.
- Add approved client/partner or news content templates only if their Phase 2 owners and content sources are confirmed.
- Preserve legacy URLs through approved redirects/aliases; implement the Training Portal handoff with its owner-approved destination.
- Implement and secure the contact workflow only after recipient, notice, retention, and abuse controls are approved.

**Deliverable:** content-complete staging site with reviewed copy and working primary journeys.

## Phase 5 — Quality, migration, and launch readiness

- Review content and proof approvals, legal/policy links, redirects, metadata, and image licenses.
- Validate WCAG 2.2 AA journeys, screen-reader/keyboard use, all nine viewport widths, reduced motion, and form states.
- Measure Core Web Vitals and optimize images/scripts; check SEO, sitemap, structured data, crawl/noindex rules, links, and error monitoring.
- Confirm backup/restore, deployment rollback, CMS permissions, secrets, incident ownership, and Training Portal continuity with its owner.
- Obtain final business, brand, privacy, and technical approvals before production cutover.

**Deliverable:** signed launch checklist, go/no-go decision, and rollback plan.

## Phase 6 — Ongoing operations

- Review expiring jobs, proof claims, contact locations, and asset rights on a schedule.
- Assign CMS users, editorial owners, dependency/security updates, backups, uptime monitoring, analytics review, and accessibility feedback handling.
- Keep the public site and Training Portal as separately owned services unless an approved later project changes that architecture.

## Phase 2 readiness blockers

- Approved brand guide, vector logo/master variants, and media rights package.
- Verified company content, claims, branch data, public contact consent, and editorial ownership.
- Decision on partner marks, case studies, news, application process, and inquiry handling.
- Training Portal continuity owner and integration boundary confirmation.
- Hosting/provider, privacy, security, analytics/cookie, and CMS operational decisions.
