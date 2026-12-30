# Accessibility and browser QA

Edge via Playwright tested all 26 pages at 320, 375, 390, 430, 768, 1024, 1366, 1440 and 1920 px. No horizontal overflow or page exceptions were recorded. Main navigation, service menu, mobile menu, keyboard open and escape, FAQ, article anchors, linked images, enquiry destinations, invalid email feedback, masked fields, duplicate submit blocking, recovery and draft retention were checked. The hidden spam field has a specific display rule and a browser regression assertion.

The browser test intercepts third-party calls and deliberately returns one HTTP 400 to exercise the failure path. It tests the lead event after simulated provider acceptance. No real deliveries or analytics events were sent. Lighthouse accessibility scored 100 across the set. Real screen reader, low-vision and physical-device testing remain useful. These checks are not a WCAG certification.
