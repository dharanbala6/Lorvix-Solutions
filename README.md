# Lorvix Solutions

The site uses React, TypeScript, Tailwind and Vite. Use Node.js 22.12 or later and npm.

## Local development

Run `npm ci` and `npm run dev`. Configure these public build variables in a local `.env` file or your hosting build settings.

- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` enable enquiries.
- `VITE_CALENDLY_LINK` optionally enables a booking calendar. The default is WhatsApp.
- `VITE_CLARITY_PROJECT_ID` optionally overrides the configured Clarity project. Google Analytics and Clarity load only after consent.

Never put private credentials in client-side variables.

## Production

Run `npm run lint`, `npx tsc -b` and `npm run build`. The build prerenders the sitemap URLs and an error page. Keep the router, sitemap, hosting rules and public/llms.txt in sync when changing URLs.

Deploy the contents of `dist/` including `.htaccess` to the site document root on LiteSpeed. Replace obsolete generated HTML and assets from earlier releases. Preserve unrelated hosted files and subdomains. Clear the site cache, check direct page loads, test an enquiry and confirm the message reaches the project inbox.
