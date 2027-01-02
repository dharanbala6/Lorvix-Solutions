# Lorvix Solutions

The site uses React, TypeScript, Tailwind and Vite. Use Node.js 22.12 or later and npm.

## Local development

Run `npm ci` and `npm run dev`. Configure these public build variables in a local `.env` file or your hosting build settings.

- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` enable enquiries.
- `VITE_CALENDLY_LINK` optionally enables a booking calendar. The default is WhatsApp.
- `VITE_CLARITY_PROJECT_ID` optionally overrides the configured Clarity project. Analytics storage defaults to denied. Without a trusted regional policy, both vendors wait for consent. See reports/seo/consent-verification.md in the local workspace.

Never put private credentials in client-side variables.

## Production

Run `npm run lint`, `npx tsc -b` and `npm run build`. The build prerenders the routes in src/sitePages.tsx and an error page, then generates the public and production sitemaps. Update each modified date only for meaningful content changes. Keep hosting rules and public/llms.txt in sync with routes.

Deploy the contents of `dist/` including `.htaccess` to the site document root on LiteSpeed. Replace obsolete generated HTML and assets from earlier releases. Preserve unrelated hosted files and subdomains. Clear the site cache, check direct page loads, test an enquiry and confirm the message reaches the project inbox.

## Lorvix Insights

The local audit folder is excluded from Git. If available, see docs/seo/18-content-publishing-guide.md for editorial workflow and docs/seo/24-release-checks.md for release verification. Use the generated dist/.htaccess for article routing.

## Industrial website release

Use npm ci, npm run build, npm run lint and npm test. Run npm run preview:apache in a separate terminal for the local Windows XAMPP preview. APACHE_ROOT defaults to D:/xampp/apache. The Apache process listens on loopback port 4498 and reads dist/.htaccess. Stop it with Ctrl+C. In another terminal run npm run test:redirects, npm run test:e2e (Edge) and npm run audit:lighthouse (Chrome). Use a local Apache-compatible server if your distribution uses different modules. For individual audits pass paths after --, for example npm run audit:lighthouse -- /insights /manufacturing-website-design.

Run npm run indexnow:dry-run locally. Run npm run build and npm test before release. The local deployment checklist, when available, is at reports/seo/deployment-checklist.md. Keep the submission state outside the web root. The production ZIP is for the marketing domain only.
