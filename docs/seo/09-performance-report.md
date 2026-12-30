# Local production comparison · 28 December 2026

Headless Chrome and Lighthouse 13.9.1 on localhost. The baseline uses the previous eight-page production build and the same lab setup. Times are milliseconds. New pages have no earlier measurement.

|Path|Prior score|New score|Prior LCP|New FCP|New LCP|New TBT|CLS|
|---|---:|---:|---:|---:|---:|---:|---:|
| / | 99 | 99 | 1546 | 1540 | 1540 | 90 | 0 |
| /small-business-website-development | new | 100 | — | 757 | 1207 | 9 | 0 |
| /business-website-development | 99 | 99 | 1649 | 1484 | 1648 | 6 | 0 |
| /website-design-agency | 99 | 99 | 1728 | 1535 | 1750 | 64 | 0 |
| /web-development | 99 | 100 | 1586 | 758 | 1283 | 31 | 0 |
| /shopify-development | 100 | 99 | 1435 | 1487 | 1722 | 12 | 0 |
| /case-studies | new | 100 | — | 1490 | 1490 | 28 | 0 |
| /insights | 100 | 100 | 1486 | 1479 | 1479 | 8 | 0 |
| /contact | 100 | 100 | 758 | 1479 | 1479 | 27 | 0 |
| /privacy-policy | 100 | 100 | 1491 | 1483 | 1483 | 16 | 0 |

Accessibility, Best Practices, SEO and Agentic Browsing scored 100 on all ten pages. The final build retained local fonts, responsive image sources, lazy portfolio previews and compressed static assets. The main JavaScript bundle grew from 84.16 to 90.77 kB gzip as the two pages and mobile navigation were added. Inspect further code splitting if field interaction times deteriorate.

Individual lab runs vary. These measurements do not establish a ranking change. Field INP, real-user p75 LCP and international server response time require separate data.
