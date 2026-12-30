# Local mobile Lighthouse · 30 December 2026

Same local Apache preview, Chrome and Lighthouse 13.9.1. Scores are lab observations. User devices, networks, cache, server load and consented trackers can differ. INP needs real interaction data. The baseline contained 19 routes and performance scores of 95–100. The first expanded build measured 2,706 ms LCP on Insights. After adding an 800 px cover option and serving the smaller original brand mark where appropriate, Insights recorded 2,070 ms. The final 26-route run scored 98–100 on performance and 100 in each other category.

|Path|Old perf|Old LCP ms|Perf|A11y|Practices|SEO|Agentic|LCP ms|CLS|FCP ms|TBT ms|
|---|---|---|---|---|---|---|---|---|---|---|---|
|/authors/lorvix-solutions|99|756|99|100|100|100|100|1552|0|1552|0|
|/b2b-product-catalogue-development|New|New|99|100|100|100|100|1658|0|1583|25|
|/business-website-development|99|1680|99|100|100|100|100|1556|0|1556|3|
|/case-studies/dhanalakshmi-enterprises|New|New|100|100|100|100|100|756|0|756|4|
|/case-studies/nanotech-pvd|New|New|100|100|100|100|100|759|0|759|23|
|/case-studies/pixel-frames|New|New|100|100|100|100|100|757|0|757|22|
|/case-studies/spectrum-cutting-tools|New|New|99|100|100|100|100|1605|0|1605|0|
|/case-studies|100|755|99|100|100|100|100|1556|0|1556|0|
|/contact|100|1409|100|100|100|100|100|755|0|755|0|
|/custom-erp-development|New|New|99|100|100|100|100|1672|0|1672|26|
|/|100|779|99|100|100|100|100|1574|0|1574|9|
|/insights/business-website-development-cost|98|2275|99|100|100|100|100|1361|0|761|106|
|/insights/custom-erp-vs-ready-made-erp|98|2286|99|100|100|100|100|1771|0|1579|24|
|/insights/how-long-to-build-a-website|99|2095|100|100|100|100|100|1281|0|756|26|
|/insights/how-to-hire-a-website-developer|96|1809|99|100|100|100|100|1687|0|1569|15|
|/insights/manufacturing-website-guide|97|2505|100|100|100|100|100|1431|0|756|32|
|/insights/shopify-vs-custom-ecommerce|98|2292|100|100|100|100|100|1432|0|757|1|
|/insights/website-quote-checklist|99|2035|99|100|100|100|100|1646|0|1571|14|
|/insights/website-redesign-checklist|98|2186|99|100|100|100|100|1685|0|1565|9|
|/insights|95|2896|98|100|100|100|100|2070|0|1583|14|
|/manufacturing-website-design|New|New|99|100|100|100|100|1717|0|1626|11|
|/privacy-policy|100|1409|99|100|100|100|100|1553|0|1553|0|
|/shopify-development|99|1827|99|100|100|100|100|1677|0|1547|0|
|/small-business-website-development|100|1206|100|100|100|100|100|1206|0|756|0|
|/web-development|100|1417|99|100|100|100|100|1556|0|1556|0|
|/website-design-agency|100|1431|100|100|100|100|100|1356|0|756|0|

The common JavaScript bundle grew from roughly 96 to 107 KB gzip with the expanded navigation, services and case studies. The CSS is about 7.5 KB gzip. Article bodies stay in static HTML. Monitor shared JavaScript as content grows. Lighthouse still identifies unused JavaScript and render-blocking opportunities. Track [field Web Vitals](https://web.dev/vitals/) by device.
