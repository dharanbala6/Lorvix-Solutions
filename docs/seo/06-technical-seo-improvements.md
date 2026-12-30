# Technical implementation

React Router and the prerenderer share src/sitePages.tsx. Each public page has an editorial modification date. A normal build produces public/sitemap.xml and dist/sitemap.xml after validating route uniqueness, page metadata, canonical tags, JSON-LD, robots directives and inbound links. The noindex error page and billing app stay outside the sitemap. Keep the hosting route list in sync for future pages.

Updated Apache/LiteSpeed and Netlify rules support direct requests. Original routes and the separate application remain intact. Preserve the original site verification, protected directories, analytics IDs, search crawler permissions and training preferences. JSON-LD uses the actual icon URL, one Organization ID, related ProfessionalService, WebPage, WebSite, Service, FAQPage, breadcrumbs, Article and project CreativeWork nodes. No unsupported ratings or profiles.

The earlier live crawl showed a possible hosting-level HTTP www redirect chain. Retest after release. Local rules cannot override an earlier upstream redirect. Do not alter DNS. Review the changed URLs and rerun Ahrefs after publication.
