# TOP RACK corporate website

Local Next.js website and Payload CMS foundation for the TOP RACK Allied Marketing Services redesign.

## Run locally

1. Use Node.js 22.23.4 or Node.js 24.22.1 and later, as specified in `package.json`.
2. Install packages with `npm install`.
3. Copy `.env.example` to `.env.local` and set a strong `PAYLOAD_SECRET` plus a working PostgreSQL `DATABASE_URL`.
4. Start the app with `npm run dev` and open `http://localhost:3000`.
5. The Payload admin is at `/admin`. Create the initial CMS administrator before giving access to any editors.

`CMS_READS_ENABLED` is off unless explicitly set to `true`. The public pages use reviewed, typed local content as a fallback; service detail pages can read published service records from Payload when the flag and database are configured. The CMS collections are ready for pages, services, jobs, news, media, and users. No content has been seeded into a database.

## Existing Training Portal

The site links to the existing `/portal/` path. Deployment and domain routing must continue serving the current portal at that path; this project does not replace or proxy the portal.

## Before public launch

- Confirm the supplied TOP RACK logo is approved for digital use; obtain a high-resolution transparent or vector original and confirm the official palette and typography.
- Confirm usage rights for the official TOP RACK field photos currently referenced by the site; store approved media in the CMS and record releases where required.
- Verify service copy, company history, mission/vision, contact details, locations, and all claims with company owners.
- Confirm vacancy status and application handling. The site currently directs candidates to the published company contact channel instead of implying an open job or using the unverified external form.
- Approve client/partner marks and stories, and confirm an editorial owner before adding those pages or news updates.
- Configure and test production PostgreSQL, secret handling, hosting, backups, privacy notice, contact routing, and legacy redirects.

Planning documents are in `docs/`.
