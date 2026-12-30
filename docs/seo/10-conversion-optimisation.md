# Analytics and conversion configuration

Keep the existing GA4 stream and Clarity project. Consent gates initialisation. One manual page view is emitted per route. Event parameters contain the allowlisted service, the first consented page in the current tab and, where appropriate, a channel. Query text, personal details and message contents are excluded from custom event payloads. The tab-level landing label is a diagnostic. Use the GA4 session acquisition report for organic attribution.

|Events|Meaning|
|---|---|
|quote_cta_click, form_start, form_error|Interest, first input and errors.|
|quote_request|Validated attempt immediately before submission. An attempt may fail.|
|form_submit_success, generate_lead|The same accepted EmailJS request. Mark only generate_lead as a key event. Never sum these two.|
|phone_click, email_click, whatsapp_click|Channel selections. Existing contact_link_click keeps the channel breakdown for continuity.|
|service_view, portfolio_view, case_study_view, portfolio_site_click|Service visit, project selection, changed detail or visible study, outbound project click.|
|article_view, article_quote_click, article_whatsapp_click|Reading and contact intent. See the article tracking guide for attribution.|

External administrator tasks. In DebugView check the consent transition and exactly one page_view and generate_lead per successful test. Review automatic form tracking and outbound click settings for overlap and unwanted parameters. Register event-scoped landing_page, service and channel dimensions as needed. Verify real inbox receipt on an approved test. Review masked fields in Clarity. Compare session default channel, landing page and geography to a restricted deduplicated enquiry register. Count WhatsApp only after receiving an actual qualified message. Provider acceptance cannot establish delivery or a sale.
