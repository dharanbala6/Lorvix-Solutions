# Article measurement

Use the existing consented GA4 property. Declining must leave navigation, share and forms usable. Clarity masks enquiry forms. Inspect a consented test recording before buying traffic. Disable overlapping automatic form and outbound events, and review URL redaction in administrator settings.

|Signal|Meaning|
|---|---|
|article_view, article_engaged|Article loaded with analytics enabled, then 30 seconds in a visible tab|
|article_scroll_75, article_completed|Viewport reached 75% and then the end of the article body. This is a reading proxy.|
|related_article_click, article_service_click|Navigation to another guide or service|
|article_quote_click, article_whatsapp_click|Contact intent from the guide|
|article_share, rss_feed_click|Completed native sharing or clipboard action, successful feed address copy or direct XML link activation|
|quote_request, form_error|Validated attempt or failure|
|generate_lead, form_submit_success|Two names for one provider-accepted submission. Count generate_lead once. Verify delivery separately.|

Register source_article, service, landing_page and channel as event dimensions. source_article is the latest consented guide in the same tab. landing_page is the first measured page. Compare first-touch and assisted journeys separately. Recognised campaign values in AnalyticsConsent.tsx carry across pages after consent. Example test URL /?utm_source=instagram&utm_medium=paid_social&utm_campaign=website. Unrecognised campaign values are excluded from custom events. Never place customer identifiers in campaign URLs. Do not claim attribution before consent or across devices.

Weekly, filter Search Console to the exact site and /insights/ pages. Compare visible non-brand clicks and impressions by country with equivalent periods. In GA4 segment organic sessions by country and landing page. Divide distinct engaged readers, service visitors and accepted enquiries by the corresponding eligible article population. Review WhatsApp clicks separately from messages received. Deduplicate actual qualified enquiries by business and project in a restricted register. Exclude tests and spam. Report unknowns and small samples. Never add clicks to lead totals.
