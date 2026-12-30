# Lorvix Solutions · industrial website release

**Local release verified. Production remains unchanged.** The homepage and navigation now prioritise manufacturing websites, supplier catalogues and RFQs. Industrial buyers can go from a capability question to a comparable project and a service-specific enquiry.

|Check|Baseline|Final|Status|
|---|---|---|---|
|Canonical indexable pages|19|26|PASS|
|Repeated page titles|0|0|PASS|
|Broken internal links and fragments|0|0|PASS|
|Orphan pages|0|0|PASS|
|Mobile lab performance|95–100|98–100|PASS|
|Accessibility, best practices, SEO, agentic browsing|100|100|PASS|
|Retired Chennai URLs|404|301 in local release|FIXED|
|Duplicated Why Lorvix section|Two copies|One|FIXED|
|JSON-LD syntax and local expansion|19 prior graphs|26 final graphs|PASS|
|IndexNow|Absent|Key and dry run verified locally|PASS|
|Inbox delivery, NDA terms, provider anti-abuse settings|Unverified|Owner verification needed|NEEDS REVIEW|
|Live IndexNow, GSC, Bing and field data|No account or deployment access|Pending|BLOCKED BY EXTERNAL ACCESS|
|Billing application edits and Google Indexing API|Outside scope|None|NOT APPLICABLE|

## Surface area

Seven new URLs are /manufacturing-website-design, /b2b-product-catalogue-development, /custom-erp-development, /case-studies/nanotech-pvd, /case-studies/spectrum-cutting-tools, /case-studies/dhanalakshmi-enterprises and /case-studies/pixel-frames. The existing website-design-agency page keeps the redesign intent. The two retired Chennai addresses and the redesign alias have named replacements in redirect-map.csv.

The home, five existing services, case directory, Insights hub, eight published guides, organisational author and contact pages were updated. Privacy retains its previous editorial date. Shared navigation and schema span the public pages. All 19 prior public marketing URLs returned 200 and their titles matched the pre-change local HTML. No repeated title was reproduced in this set. Historical Bing variants require URL-level exports. The marketing host’s historical billing issues remain separate.

## Verification and constraints

Build, lint, TypeScript, SEO and link tests passed. Local browser tests passed with intercepted forms and analytics. Apache passed 52 alias and cache checks, the production-shaped key check, parameterised access to all 26 pages and genuine 404 checks. XML parsing confirmed eight public RSS entries. Production assets exclude the draft. Lighthouse reports and screenshots are included separately. Local rendering cannot prove live indexation, ranking, field INP, lead delivery or commercial results.

The existing Google verification file, consented GA4 and Clarity configuration remain. New events include service_cta_click, guide_to_service_click and checklist_copy. Existing events are retained for continuity. Avoid adding the old and new guide click names together. Only provider acceptance triggers generate_lead.

## References and records

See changed-files.txt, metadata-before-after.csv, structured-data-report.md, lighthouse-before-after.md and deployment-checklist.md. The review used the installed SEO, copywriting, CRO, accessibility, analytics, schema, performance and site architecture skills plus best-practices, directory-submissions and link-building from the requested catalogues. References include [Google Search Essentials](https://developers.google.com/search/docs/essentials), [Google crawling and indexing](https://developers.google.com/search/docs/crawling-indexing), [Playwright](https://playwright.dev/) and the sources in the supporting reports.
