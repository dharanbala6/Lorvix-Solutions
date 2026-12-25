# Lorvix discovery and enquiry review · 25 December 2026

## Evidence and decisions

The live ARD endpoint and Shopify page returned HTTP 404 during the follow-up check. The six live sitemap URLs excluded Shopify as a separate service. Five secondary pages returned HTML with an H1 and a matching canonical. The homepage was readable via web search but two direct Python requests closed early. Check the CDN or origin logs before attributing this to any particular bot. All four linked client domains responded with HTTP 200. Public reachability alone does not establish credentials. The existing portfolio is the source for attribution. No new client endorsement, Shopify platform claim for Pixel Frames or performance case study was added.

|Priority|Observed before|Change in this build|Risk and follow-up|
|---|---|---|---|
|1|An enquiry was delivered through client-side EmailJS without a durable receipt accessible to this audit|Preserved delivery, added an immediate in-flight guard and success-only measurement, made business name optional|High business impact. Verify inbox and provider logs. Server validation, abuse controls, durable storage and cross-device retry deduplication require backend access.|
|2|ARD missing, combined schema type and old Contact reference|Linked ARD to a real brief resource. Organization now uses the exact bare origin and ProfessionalService points to it. The build checks all indexable graphs.|Low implementation risk. Check hidden files and MIME types after upload. The requested logo URL serves HTML. The service logo, Organization image and logo contentUrl point to the real icon.|
|3|No dedicated Shopify destination, generic contact CTA|Added a Shopify page, contextual service labels, About copy and an editable brief on Contact. Removed unpriced offers from structured data.|Moderate risk. Compare actual enquiries by landing page and confirm scope exclusions.|
|4|Page views alone could not distinguish attempts from accepted requests|Consent-gated interaction events and a private weekly review process|Do not infer qualified projects from analytics.|

The previous six pages remain. The retired marketing Billing URLs still return 404. No separate application or account was changed. No fixed price, completion date or new results claim has been introduced. Keep custom quotes until the owner confirms any package scope, currency, exclusions, recurring fees, handover and support terms. Existing revision and bug-fix commitments need to match contracts.

## Ahrefs follow-up · 25 December 2026

The supplied overview shows 100 health, 93 AI discoverability, zero errors, three warnings and thirteen notices. The PDF displays only the top issue categories. The live homepage still returned the older combined type array. The local archive has a standalone Organization and linked ProfessionalService. The public service guides now link to related guides. Distinct incoming page counts in the static release follow.

- / receives links from 6 other pages.
- /web-development receives links from 3 other pages.
- /website-design-agency receives links from 3 other pages.
- /business-website-development receives links from 3 other pages.
- /privacy-policy receives links from 6 other pages.
- /contact receives links from 6 other pages.
- /shopify-development receives links from 3 other pages.

The HTTPS and www redirects are expected, but the www HTTP request first reached HTTPS www and then the apex. Local Apache testing covered 20 combinations of host, forwarded scheme, index, extension, slash and query. They now resolve directly or use one 301. After upload, run curl -IL http://www.lorvixsolutions.in/ and check the first Location points directly to https://lorvixsolutions.in/. If the hosting layer upgrades the scheme first, ask the host to consolidate the rule at its earliest redirect layer. Keep HTTPS enforcement active.

Ahrefs flagged six responses over 500 ms. HTML now permits five minutes of shared caching with browser revalidation. This affects public static pages only. A cache must actually be present to benefit. Purge cached pages and assets together on deployment. Recheck time to first byte from target markets, inspect the host cache and server timings, then run Ahrefs again. Local Lighthouse scores do not measure live hosting latency or the Ahrefs score.

## Search Console baseline

The supplied 24 September–23 December 2026 Web Search summary covers 91 days. No newer authenticated data or raw export was available.

|Period or segment|Clicks|Impressions|
|---|---:|---:|
|Property, 91 days|24|524|
|Last seven days|2|29|
|Last 28 days|6|215|
|Previous 28 days|7|153|
|Homepage|13|458|
|Billing app homepage|6|93|
|Retired Billing marketing page|5|187|
|Industrial page, average position 6.1|0|63|
|US|0|159|

Property CTR was 4.58%. India accounted for 21 clicks. All five query-table clicks were branded. The remaining 19 are unknown. Web development, design and contact had one impression each. The last 28 days gained 62 impressions but lost one click. The last week was 98 clicks below 100. Do not add page totals or infer US queries. Keep existing service titles until combined page/query and country/query evidence justifies a change. Commercial discovery is the clearest observable constraint. Qualification, delivery and session conversion are unknown.

Weekly eligible organic landing sessions × successful new enquiry rate × qualified share gives a planning estimate. At 4% and 50%, 100 sessions imply two qualified projects. To reach 5–10 at combined rates of 1%, 2% or 5% requires 500–1,000, 250–500 or 100–200 sessions respectively. These scenarios do not estimate the probability of reaching the goal.

## Keyword and page map

The generated pages.csv records the exact proposed copy, response expectations and structured types. Search examples below were checked on 25 December with country words in the query. Local rankings and volumes were unavailable. The gaps refer to the sampled excerpts.

|Buyer task and target|Search sample|What the Lorvix page adds|
|---|---|---|
|Manufacturing catalogue, RFQ, CNC shop, /business-website-development|CNC manufacturing website design RFQ USA Australia agency · [FeedRate Works](https://www.feedrateworks.com/) focuses on machining capabilities|A coating application path and a request for one specification sheet and an actual enquiry example|
|Clothing collections and migration, /shopify-development|Shopify clothing store setup development packages UAE Australia · [Vexa](https://shopify.vexa.ae/en/pricing) explains cost factors|A three-colour, four-size stock example, cost exclusions and an editable scope|
|Small-business redesign, /website-design-agency|small business website redesign preserve URLs UK Canada agency · [Timeless Ventures](https://timelessventures.ca/website-redesign/) covers URL inventory|A walkthrough of product choices plus custom-file ownership and quote inputs|
|Workflow software, /web-development|ERP and integrations are secondary hypotheses|One order, the systems involved and role-based testing|
|Studio, /|Brand and portfolio|Compare work and start an enquiry|
|Quote, /contact|Project scope|Prepare an editable brief without entering an email|
|Privacy, /privacy-policy|Data use|Review analytics choices|

**Private case-study draft.** A buyer at a tooling company needs to choose a coating before asking for a price. Lorvix’s existing portfolio describes grouping [Nanotech PVD](https://nanotechpvd.in/) coatings by application. The example lets a buyer start with cutting tools, dies or moulds and take a requirement to the engineering team. The site title confirms the application categories. No conversion data or independent client approval for a longer case study was supplied. Obtain permission before publishing a new case study.

**Private guide draft.** How many products are in your migration? Export one collection. Count unique parent products separately from sellable variants. Match each variant to its SKU, image, stock and price. List old links and their replacements. Test one order with the intended delivery region. Share the counts, exceptions and a redacted sample for a more precise scope. Publish only if real enquiries support this question.

## Measurement and 90-day review

Keep populated trackers outside the public root and Git. The CSV files are empty templates. Start a Monday cohort using ISO dates and an agreed reporting time zone. Keep missing weeks as incomplete rows and unknown values blank. Use one row per week in weekly.csv. Run python review/weekly.py and use --test for synthetic checks. Mark complete only with reliable coverage and pending set to zero. The script reports counts, the last 12 complete weeks meeting at least five including weeks above ten, consecutive four-week mean, conversion, qualification, international share and gaps. Zero denominators return N/A. Historical attainment cannot predict future odds.

Use Search Console Web Search property totals separately from an agency page filter limited to the homepage, four service pages and contact on lorvixsolutions.in. Exclude legal, account, product and application URLs. Report Billing separately. Export complete 7- and 28-day windows split by page, query, country and device. Classify brand, ambiguous variants, commercial, unrelated and unknown. Never add Google clicks to sessions or double count AI appearances.

Use segments.csv for service and channel breakdowns. Separate observed referrer from self-report. Use Google Search, ChatGPT, Claude, Gemini, Perplexity, referral, other or unknown. Direct traffic can hide AI. Count eligible organic landing sessions and accepted distinct enquiries from that same cohort. Keep AI referrals separate. In GA4 review service_view, quote_cta_click, form_start, form_error, generate_lead and contact_link_click. Only provider acceptance triggers generate_lead. A click, failed request or WhatsApp redirect is not an enquiry. Disable overlapping automatic form events if already configured. Check consent, masking, URL redaction and DebugView before relying on counts.

Keep a restricted first-party register with initial date, business/project key, source, service, review status, country, call, win and currency. Require a usable contact, genuine new buyer, specific service need and apparent paid intent. Unknown budget is acceptable. Deduplicate the same business and project across channels for 30 days. Count separate projects separately. Review uncertain cases and update the original cohort. Exclude QA, spam, support, registrations, pitches, jobs and follow-ups. Count WhatsApp only after an inbound message qualifies. International means outside India. Never mix currencies or export personal details to GA.

Use ai-tests.csv in fresh sessions with search enabled where available. Record actual locale, URLs, errors, competitors and product. Mark unavailable tests explicitly. Divide unaided recommendations by completed unaided tests. Separately divide linked citations including recommendations with a link by the same denominator. Track branded accuracy apart. No tests have been claimed or automated.

- Days 1–7. Verify the live release, delivery and consent. Capture the first complete week and inspect combined commercial query data.
- Days 8–30. Check index coverage and submitted links. Review repeated questions and permission for project evidence. Check directory eligibility before listing anywhere. No eligibility has been established.
- Days 31–60. Test industrial snippets if relevant impressions persist without clicks. Test proof placement if visits lack starts. Investigate validation and provider failures if starts lack completions.
- Days 61–90. Compare complete cohorts with baseline. Report the remaining gap, wins and revenue. Choose the next three experiments from snippet relevance, proof near the CTA and form friction. Avoid statistical claims from small samples. No unattended monitoring is active.

## Reproduction and rollout

Run npm ci, npm run lint, npx tsc -b --force and npm run build. Use npm run preview for a visual check. For response tests serve dist on localhost with Apache rewrite and overrides or LiteSpeed. With Edge and playwright-core 1.66.1 available, run node scripts/check-browser.cjs against http://127.0.0.1:4498 or set PREVIEW_URL to another local origin. The test intercepts email and analytics. Run node scripts/check-redirects.cjs against the Apache preview on port 4498 for the redirect checks. No external submissions are authorised. Run Lighthouse with the Agentic Browsing category enabled. See results.csv for local lab results. Field p75 LCP, CLS and INP require real traffic.

Back up the current release. Deploy only the contents of the LiteSpeed ZIP, including .htaccess and .well-known. Preserve unrelated files, DNS, application routes and mail settings. Purge caches. Verify /.well-known/ard.json returns 200 JSON, /project-brief.md serves the declared type, and each sitemap URL loads without script execution. Check 404s, redirects, canonical selection, manifest icons, Clarity consent and a separately authorised test delivery. Submit the updated sitemap in Search Console, inspect the Shopify URL and rerun Ahrefs and Lighthouse. Restore the previous complete release and purge caches if navigation, delivery or discovery regresses.

## Sources and tools checked on 25 December 2026

Reviewed relevant sections of [marketing skills](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills) at 52e78c716af775e50b80f72025413872aa0b09b5 under MIT. Modules covered seo-audit, site-architecture, ai-seo, schema, content-strategy, copywriting, cro, analytics, conversion-tracking and free-tools. Reviewed [webapp-testing](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing) at 719bc4d770751e89b8937629f83a2f87bcdef070 under Apache 2.0. No external skills were installed.

The installed Lighthouse ARD auditor and its conformance tester supplied the executable checks. Existing robots rules retain search and training choices. [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518) and [Bing](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) document different fetchers. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) controls specified Gemini training and grounding uses separately from Google Search. Review [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [recrawl requests](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [Search Console](https://support.google.com/webmasters/answer/7576553) and [GA4 events](https://developers.google.com/analytics/devguides/collection/ga4/reference/events). Robots rules do not secure private paths.
