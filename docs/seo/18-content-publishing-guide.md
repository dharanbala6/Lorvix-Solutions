# Publish a guide

Use Node 22.12+ and npm ci. All site content is compiled locally. No paid CMS, new server process or scheduled publishing is required.

1. Copy docs/seo/article-template.md to content/insights/your-slug.md. Keep status draft. Replace every placeholder, including the slug matching the filename. Use JSON between the two delimiter lines. Keep draft artwork outside public.
2. Write an opening answer, plain level-two headings, real examples, comparisons and a useful action. Use Markdown links with absolute paths from site root. Avoid raw HTML. Cite external evidence in sources as pairs of label and HTTPS address. Link published related slugs only. Put service slugs in services. The first choice should be the most relevant. A single service is preselected on contact.
3. Review privately in a local copy or branch. Temporarily mark the file published there, add real YYYY-MM-DD dates and a licensed 1200 × 630 WebP under public/covers. Start npm run dev, open /insights/your-slug and refresh after edits. Never upload the private preview. Restore draft status and remove private images before producing any shared build.
4. After approval set status to published, use the true first publication date and initially match modified. Change modified only for substantial updates. Recheck the date if deployment is delayed. The build rejects future dates. Do not ship a scheduled draft.
5. Run npm run lint, npx tsc -b and npm run build. Test the resulting dist on an Apache or LiteSpeed preview with overrides enabled. A basic static file server will miss the extensionless article rules. Check the article, feed, sitemap, related guides and mobile layout. Add an editorial link from an older guide when it helps.
6. Deploy only the final dist contents after approval, including generated .htaccess. Never copy content, docs, source or .env to the public root. Roll back using the previous full release if checks fail.

A normal new guide needs one Markdown file and its approved cover. Routing, cards, metadata, reading time, in-page navigation, related links, sitemap, RSS, discovery links and schema come from the shared data. Production JavaScript carries metadata and the current page supplies the article body. All drafts are excluded before bundling.
