# Lorvix release review · 28 December 2026

## What changed

The mobile homepage leads with quote and portfolio choices, client examples, the reasons to work with Lorvix, services, process, FAQs and the enquiry form. Desktop keeps the paired forms. Optional draft storage stays in the current browser tab and clears on successful submission. WhatsApp opens editable messages. Similar-project links carry a recognised reference. The checklist opens the brief builder. The old tool panels and unconfirmed guarantees were removed. The manufacturing guide and case studies show verifiable work. The ERP page describes an illustrative workflow and links to the public billing sign-in. The separate application was untouched.

## Checks completed locally

Production build, TypeScript project build, ESLint, JSON-LD parsing and expansion passed. Static checks verified 19 canonical pages, fragment links, image dimensions, all eight RSS items and draft exclusion. Apache with overrides enabled passed 20 host and cache checks, 27 article and author aliases with campaign retention, RSS response type and unknown and draft URL checks. Browser tests covered JavaScript-disabled content, keyboard navigation, consent controls, 320, 375, 390, 430, 768, 1024, 1366, 1440 and 1920 px, Instagram and Google campaign examples, five service selections, WhatsApp text and phone, form errors, retry, double submission, saved drafts and simulated article to service to case study to enquiry. EmailJS was intercepted. The first HTTP 400 in the log exercises recovery. Google and Clarity requests were stubbed. No lead was sent.

## Mobile Lighthouse

Local Chrome Lighthouse 13.9.1. The earlier column comes from the previous studio build. The current column is the final local run for each page. An earlier pass under concurrent load showed higher blocking times. Scores vary by machine. The lab environment excludes real CDN latency and consented third-party traffic. INP requires real interactions and field measurement.

|Path|Earlier performance|Current performance|Accessibility|Best practices|SEO|Agentic browsing|LCP ms|CLS|
|---|---|---|---|---|---|---|---|---|
|/authors/lorvix-solutions|New|100|100|100|100|100|1474|0|
|/business-website-development|99|100|100|100|100|100|1357|0|
|/case-studies|100|100|100|100|100|100|757|0|
|/contact|100|99|100|100|100|100|760|0|
|/|99|99|100|100|100|100|757|0|
|/insights/business-website-development-cost|New|100|100|100|100|100|1499|0|
|/insights/custom-erp-vs-ready-made-erp|New|100|100|100|100|100|1059|0|
|/insights/how-long-to-build-a-website|New|99|100|100|100|100|1578|0|
|/insights/how-to-hire-a-website-developer|New|100|100|100|100|100|1494|0|
|/insights/manufacturing-website-guide|New|100|100|100|100|100|1497|0|
|/insights/shopify-vs-custom-ecommerce|New|99|100|100|100|100|1576|0|
|/insights/website-quote-checklist|New|100|100|100|100|100|1509|0|
|/insights/website-redesign-checklist|New|100|100|100|100|100|1502|0|
|/insights|100|100|100|100|100|100|1055|0|
|/privacy-policy|100|100|100|100|100|100|756|0|
|/shopify-development|99|100|100|100|100|100|1508|0|
|/small-business-website-development|100|100|100|100|100|100|1485|0|
|/web-development|100|100|100|100|100|100|756|0|
|/website-design-agency|99|100|100|100|100|100|1432|0|

## Business and advertising decisions

Hold paid spend until a live enquiry reaches the intended inbox and consented campaign attribution is verified. Match each campaign to its service route. Run desktop and mobile checks with actual ad URL parameters, assess recording consent in target regions and reconcile accepted messages against qualified work. No advertising, DNS change or deployment was performed.

Request authorised anonymised billing screenshots of the dashboard, invoices, customers, payments, analytics and reporting. Obtain permission and platform evidence for any Shopify-specific portfolio attribution. Confirm public testimonials, optional pricing, revision and support terms and a named author before enabling them. The pricing and testimonial arrays are in src/lib/approvedContent.ts. Google Favorites remains disabled.

## Deployment after approval

1. Back up the current web root and hosting rules. Deploy the contents of Lorvix-Search-Ready-LiteSpeed.zip to the marketing domain only. Preserve unrelated verification files and subdomains. Include hidden .htaccess and .well-known files. Purge LiteSpeed and CDN caches. The source and review ZIPs are private.
2. No new environment keys are required. For a rebuild keep VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY. VITE_CALENDLY_LINK and VITE_CLARITY_PROJECT_ID are optional. The ZIP contains static build output. Never upload .env.
3. Fetch every URL in changed-urls.txt without cookies. Check 200, canonical and source HTML. Check www, HTTP, .html and slash redirects, unknown URLs, retired billing paths, /robots.txt, /rss.xml, /sitemap.xml, /llms.txt, /site.webmanifest, /.well-known/ard.json and real static assets. Confirm unpublished content remains inaccessible.
4. Run the live home, service, article and author URLs through [Schema.org](https://validator.schema.org/) and [Google Rich Results](https://search.google.com/test/rich-results). These external validators were not run against unpublished content. Check the live feed with the [W3C feed validator](https://validator.w3.org/feed/).
5. Send one authorised test, verify inbox receipt, reply-to, project and service context, mobile WhatsApp and error recovery. Check GA4 DebugView and Clarity masking before buying ads. Retest performance on the public host.
6. Check https://lorvixsolutions.in/sitemap.xml in Google Search Console and Bing Webmaster Tools. Submit if missing or if the existing submission has errors. Inspect the hub, priority articles and commercial pages. Request indexing for important changes without repeatedly submitting the same sitemap. Monitor indexing, non-brand traffic and qualified enquiries weekly. No ranking, citation or acquisition timeline is guaranteed.
