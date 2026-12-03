# Reference Audit

**Research date:** 2026-12-03  
**Reference:** [Accenture United States homepage](https://www.accenture.com/en), served with the Philippines country context in the observed browser session.  
**Company source:** [TOP RACK Allied Marketing Services](https://toprack.com.ph/)

## Method and scope

The public pages were inspected with browser rendering, accessibility/DOM snapshots, and the public page text. Accenture home screenshots were captured at 1440 × 1000 (desktop), 768 × 1024 (tablet), and 390 × 844 (mobile). TOP RACK home was also viewed at desktop and phone sizes to inventory the current presentation. Captures were inspected in-session; screenshot files were not saved into the repository.

The following reference controls were opened or inspected: Services and Careers navigation menus, service groups, editorial card actions, hero video pause control, carousel slider, client spotlight links, award disclosures, careers call to action, news carousel controls, search destination, country selector, and footer links. Search was opened directly; its page exposed popular searches and query parameters, while some result content appeared dynamic or skeletal in the snapshot. No account was used.

This is an observation of the accessible public pages on the research date, not a claim about every regional site variant. Browser snapshots can omit visual states, and some content changes over time.

## Accenture reference findings

### Homepage and hierarchy

- The page leads with a dark, full-bleed, motion-led brand hero and very large headline. A visible pause control is provided for the background video.
- Editorial insight tiles follow the hero in a high-contrast, staggered grid. Each has a category, headline, summary, and a clear expansion/read link.
- The page continues through a leadership quote carousel, featured client story plus additional linked client stories, award disclosures, careers feature, news carousel, and a dense utility/legal footer.
- The hierarchy uses scale, contrast, generous spacing, and imagery to separate content areas rather than relying on many rounded cards.

### Navigation and search

- Desktop navigation exposes top-level Services, Products, Insights, About Us, and Careers, plus Search and country/language selection.
- Services opens a large grouped menu with a landing page and capability and industry groupings. The reference includes 19 capabilities and 20 industries in the observed menu; TOP RACK needs a much smaller, task-focused taxonomy.
- Careers opens grouped links for jobs, life at the company, and hiring guidance. About Us has grouped company/organization links.
- At phone width, navigation collapses behind a menu control. Opening it reveals a full-screen/drill-down menu with a close control, grouped links, and country/language selection.
- Search is a distinct global entry point. The destination exposes popular searches and URLs carrying the search term, page, sort, and filter state.

### Interactions and motion

- Editorial cards expose a button-labelled card and explicit read/expand links. The inspected links lead to the corresponding article pages; visual card expansion behavior is not assumed beyond the observed controls.
- A leadership quote has a slider control. The news strip has Pause, Previous, and Next controls. Client stories are presented as one featured item and several further story links.
- Award cards have explicit disclosure buttons to reveal detail.
- Hero background video exposes a pause button. Exact animation timing, reduced-motion response, and keyboard behavior were not exhaustively tested and remain unverified.
- A cookie/privacy-choice banner appeared in the phone capture and provided a settings action and accept/reject controls.

### Responsive captures

| Viewport | Observed presentation |
| --- | --- |
| 1440 × 1000 | Horizontal primary navigation, large two-line hero headline and broad editorial grid at the fold. |
| 768 × 1024 | Compact header with menu, centered brand mark, search and locale controls; hero title and body reflow to a narrower composition; editorial items begin below the hero. |
| 390 × 844 | Compact header and menu icon; large title wraps to several lines; hero body and actions stack; cookie controls occupy a substantial lower-screen panel. |

These are visual snapshots at the specified sizes, not a complete responsive test across every intermediate width or interaction state.

### Footer

The footer has a brand link and utility destinations for Careers, About Us, Contact Us, Locations, Sitemap, privacy, terms, cookie settings, and accessibility statement. TOP RACK should provide a smaller footer based on approved local content and its applicable policies.

## TOP RACK public inventory

Observed public pages and content:

- `/` — headline “Passionate People. Powerful Results.”, merchandising positioning, services teaser, promise points, office locations, and footer.
- `/about-us/` — company overview/history, mission, vision, and image assets. The page contains visible placeholder editor copy (“Here goes your text…”) and generic button text.
- `/services/` — merchandising services (product display/shelf management; inventory management/stock replenishment), BTL (sampling/selling; brand ambassadors; events/trade shows), and other services (in-store/warehouse bundling; merchandising blitz; data reporting). Page copy also contains apparent typos and repeated positioning text.
- `/clients-partners/` — client/partner heading and a set of logo images, but placeholder body copy (“Here goes your text…”) and a generic “I am a button”. Names/logos visible in image alternatives require permission and confirmation before republication.
- `/careers/` and `/careers/merchandiser/` — one observed Merchandiser role and an Apply Now link to Google Forms. The careers landing page contains placeholder introduction copy.
- `/contact-us/` — office locations and named contacts/direct telephone numbers. Confirm currency and consent before carrying individual contact details forward.
- `/about-us/news-updates/` — linked from site navigation; the page could not be retrieved by the public browser/text tool during this audit. Inventory and freshness are unverified.
- `/portal/` — Training Portal link observed. Portal content and authentication were not inspected; preserve as a separate existing system until owners approve an access and integration review.

The current navigation includes About Us, Services, Present Clients/Partners, Careers, News and Updates, Training Portal, and Contact Us. About and services also expose section links such as Company Overview, Mission and Vision, Merchandising Services, Below the Line Marketing, and Other Services.

### Public assets and functionality observed

- The header uses a TOP RACK logo image. Request the approved vector/master logo and clear-space/color variants before designing against a raster copy.
- Home hero photography shows a merchandiser in a retail setting. Some named image alternatives include “ChatGPT”, “Firefly”, “Gemini”, or generic placeholder descriptions. Treat authorship, licenses, authenticity, and replacement status as unverified; do not assume they are approved final corporate photography.
- Public page text includes “over 25 years”, “98% Deployment Rate”, nationwide coverage, lowered sales variances in consignment outlets, and long-standing partnerships. These are published claims, but current accuracy, definitions, and approval were not verified.
- Search is not visible as a top-level control in the observed TOP RACK primary navigation. Existing nav and page links are the verified public functional affordances. A lead form, vacancy application workflow, portal flow, news interactions, and mobile menu behavior were not fully tested.
- Public pages expose social links and map embeds. No full product analytics, CMS workflows, or private-system behavior was inspected.

## Relevance to TOP RACK

Use the reference’s clear hierarchy and navigation discipline, not its brand treatment, content, visuals, exact grid, or copy. Relevant patterns are:

1. A small, stable primary navigation with clear service, company, careers, news, contact, and training paths.
2. A real-photo hero with one clear audience-specific value proposition and action.
3. Editorial service and company content with concise summaries and predictable destinations.
4. A proof/story feature only where the customer, claim, and assets are approved.
5. Strong careers and contact paths, with the Training Portal clearly preserved as a separate service.
6. Motion only where it serves communication, with pause/reduced-motion support and no autoplay dependency.
7. A complete utility footer and focused search only if the final content volume justifies it.

## Open observations

- Accenture's exact sticky-header, focus-return, keyboard-trap, reduced-motion, and scroll-trigger behavior was not comprehensively tested.
- Screenshots are visual research captures, not exported attachments; the views are represented by the dimensions and observations above.
- TOP RACK's training workflow, portal origin/authentication, news publishing status, client-story permissions, and content ownership are unresolved.
