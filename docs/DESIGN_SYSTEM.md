# Proposed Design System

**Status:** Direction and constraints for design approval. Exact logo/color/type specifications are pending official brand materials.

## Design intent

Create an editorial, people-centered enterprise identity for a Philippine merchandising and allied marketing services company. Communicate competence, field execution, reliability, and human service through real operational photography, clear content, and restrained visual elements. Use Accenture as a quality and interaction reference; all layout, copy, imagery, and brand expression must be original to TOP RACK.

## Brand inputs and gaps

- Owner-provided TOP RACK logo raster has been integrated. Request a vector/master file, approved light/dark variants, clear-space rules, minimum size, and usage restrictions for final brand QA.
- Existing visual observation suggests dark teal/ink, white, and red CTA treatments. These are visual estimates, not approved brand color values.
- Request the brand guide, exact palette, typography licenses, photography usage rights, image release status, and approved tone of voice before finalizing production tokens.
- Do not derive a new wordmark, brand gradient, or corporate type treatment by copying the reference site.

## Provisional visual principles

- **Typography:** expressive, high-contrast display scale for the lead idea; compact but readable subhead/body system; avoid long all-caps blocks. Font family and weights TBD pending brand approval and language/glyph coverage.
- **Color:** define semantic tokens (`brand-ink`, `brand-primary`, `surface`, `surface-inverse`, `text-primary`, `text-muted`, `border`, `focus`, `success`, `error`). Populate values only from approved brand assets and contrast checks.
- **Spacing:** consistent spacing scale with generous section intervals, a constrained text measure, and page gutters that scale fluidly across viewport widths.
- **Grid:** editorial asymmetric layouts on wide screens; collapse to ordered single-column stacks on small screens. Ensure source order remains logical.
- **Photography:** documentary-quality photos of actual retail execution and people with releases. Avoid fake team or client images, generic stock-worker collages, and AI-produced scenes presented as real activity.
- **Surfaces:** mostly flat, clean sections with purposeful image and color blocks. Use borders or square/low-radius treatments; avoid card grids as the default page structure.
- **Motion:** short, functional transitions only. Provide reduced-motion alternatives and persistent control for any auto-moving element; do not use motion to hide essential content.
- **Iconography:** consistent simple line icons only where they aid recognition; do not use decorative icons as filler.

## Component inventory

### Global

- Header with logo, primary navigation, one direct contact action, and responsive menu.
- Desktop service/about menus with clear grouping; mobile nested menu with a close button, Escape handling, focus control, and visible focus.
- Footer with validated address/contact routes, careers, portal, social, policy, and sitemap destinations.
- Breadcrumbs on deep pages; skip link and page-level landmarks.

### Content

- Hero with a concise headline, supporting copy, one primary action, and optional secondary action.
- Service family introduction and consistent service rows or editorial modules.
- Image/text feature, proof point or case study (only approved), people/careers feature, location directory, news item, and CTA band.
- Search results/filter controls only if search scope is approved.

### Interaction

- Buttons and text links with clear focus, hover, active, disabled, and visited states.
- Disclosure controls with `aria-expanded` and named content regions.
- Optional carousel limited to content that benefits from it; labeled previous/next, pause, slide position, keyboard access, and static/reduced-motion mode.
- Accessible form fields, inline errors, submission feedback, and privacy notice.

## Layout and breakpoint guidance

Required verification widths: **320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 px**. These are validation targets, not mandatory CSS breakpoint values.

- 320–430: single-column reading, compact logo/menu, stacked actions, comfortable touch controls; no page-level horizontal scroll.
- 768: reorganize into a narrow two-column layout only where text remains readable; use compact nav if full navigation no longer fits.
- 1024–1280: full primary navigation when it fits, wider editorial/service layouts with controlled text measure.
- 1440–1920: capped content container and larger section spacing; avoid stretching lines or image crops beyond intended composition.

## Visual QA checklist

- Test long headings, long service names, no-image states, localization-ready text expansion, error/success states, and zoom.
- Confirm all approved color pairs meet WCAG contrast; show visible focus and don't rely on hover.
- Confirm images crop responsibly and have useful alt/decorative handling.
- Confirm reduced motion, carousel pause, open/close behavior, and reading order.
- Check menu layouts and text wrapping at each required width.
