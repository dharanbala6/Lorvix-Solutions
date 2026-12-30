# Feed and discovery

[RSS 2.0](https://www.rssboard.org/rss-specification) is generated at /rss.xml with an Atom self link, site link, English language, escaped title and excerpt, category, organisation creator, UTC publication date and canonical permalink GUID. A canonical URL is a stable identifier. Preserve it on later edits. HTML pages advertise the feed in the head.

Build from scripts/editorial.mjs and scripts/prerender.mjs. Compare published URLs with the sitemap and feed on each release. The sitemap contains canonical pages only. Never add feeds, query URLs, redirects, hash fragments or drafts. The public llms.txt guide section is generated. Edit its introductory sections above the marker.

Verify /rss.xml returns application/rss+xml, /sitemap.xml returns XML, /robots.txt and /llms.txt are text, and /.well-known/ard.json is JSON. Test access without cookies. Compare the initial HTML with visible answers, metadata and [article markup](https://developers.google.com/search/docs/appearance/structured-data/article). Confirm bot access in hosting and CDN logs. Public access cannot guarantee inclusion or citation.
