import SEOHead from '@/components/SEOHead'
import { origin } from '@/lib/structuredData'

export default function PrivacyPolicy() {
  return (
    <main className="wrap policy-page">
      <SEOHead
        title="Privacy Policy | Lorvix Solutions"
        description="How Lorvix Solutions handles project enquiries, optional analytics, session recordings and your privacy choices."
        canonical={origin + '/privacy-policy'}
      />
      <article>
        <h1>Privacy policy</h1>
        <p className="policy-date">
          Last updated <time dateTime="2027-01-02">2 January 2027</time>
        </p>
        <p>
          Lorvix Solutions, based in India, is responsible for the personal information we collect through
          lorvixsolutions.in. If you have a privacy question, email{' '}
          <a href="mailto:support@lorvixsolutions.in">support@lorvixsolutions.in</a>.
        </p>
        <h2>When you ask for a quote</h2>
        <p>
          We use your name, email address and project details to respond, prepare a proposal and discuss work
          you request. Depending on the form, you may also give us a business name, phone number, website
          address or service preference.
        </p>
        <p>
          We use <a href="https://www.emailjs.com/legal/privacy-policy/">EmailJS</a> to send your enquiry to
          our mailbox. Please leave passwords, payment details and confidential customer records out of your
          message.
        </p>
        <h2>Website operation and security</h2>
        <p>
          Our hosting provider may process your IP address, browser information, the pages requested and the
          time of each request. We use technical information to deliver the site, investigate errors and
          prevent abuse. We store your analytics choice in this browserÃ¢â‚¬â„¢s local storage so we can respect it
          on future visits.
        </p>
        <h2>Chat with Lily</h2>
        <p>
          Lily is our AI assistant. The live chat widget connects your browser to
          Tawk.to. Tawk.to can receive your IP address, page address, browser information and messages,
          and use cookies to keep the conversation available across pages. Our team can review chats
          and follow up on support requests. Please keep passwords and confidential files out of chat.
        </p>
        <p>
          Chat works independently of analytics. You can also use our <a href="/contact">contact form</a>.
        </p>
        <h2>Cookieless Analytics and Visitor Measurement</h2>
        <p>
          We use <a href="https://policies.google.com/technologies/partner-sites">Google Analytics 4 (GA4)</a> to
          measure visits, campaigns and enquiries, and <a href="https://privacy.microsoft.com/en-us/privacystatement">Microsoft Clarity</a> to
          understand how people use pages and where they encounter problems.
        </p>
        <p>
          <strong>Before you decide.</strong> We start with analytics and advertising storage denied.
          Where permitted, Google Analytics 4 and Microsoft Clarity can start measuring activity
          without analytics cookies as soon as the page opens. Clarity uses a new value for each page
          view in this mode. It does not use a cookie to connect those views into a browsing history.
          If we cannot confirm permission for a service, we wait for your consent.
          Leaving the banner unanswered never grants consent.
        </p>
        <p>
          Cookieless requests can reveal your IP address during transmission, time, browser, device, language,
          page address, referring site, campaign, consent state and actions such as a contact click or a successful
          enquiry. Providers may use temporary page-level values. Clarity can transmit page content and interactions for playback
          within a single page, even without cookies. Cookieless does not mean anonymous. We do not use fingerprinting or substitute
          identifiers to link visits. Our enquiry events exclude the text you enter.
        </p>
        <p>
          <strong>Your choices.</strong> Decline stops both services, including cookieless measurement.
          A final consent change may be transmitted. Where offered, Cookieless only declines analytics cookies
          but allows the limited measurement described above. Allow analytics permits analytics cookies,
          GA4 visit and campaign reporting, and Clarity session recordings, heatmaps, clicks and scrolling.
          We mask enquiry forms in Clarity. We never grant advertising consent. With analytics enabled, Microsoft services including Bing may
          also receive requests and set third-party cookies. We cannot erase another domainÃ¢â‚¬â„¢s cookies.
          You can remove these using your browserÃ¢â‚¬â„¢s site data controls.
        </p>
        <p>
          With consent we store the landing page, last guide and recognised campaign in this tab until it
          closes or you withdraw. Project and article links can also prefill your enquiry, and WhatsApp
          messages are editable before sending. You can use the site and contact us without analytics.
          Open <a href="#analytics-settings">Analytics settings</a> at the bottom of any page to change
          your choice. We honour Global Privacy Control and Do Not Track as opt-outs. Your choice stays in
          this browser until you change it or clear site data. Withdrawal stops future measurement and
          cannot recall information already sent.
        </p>
        <p>
          <strong>Legal basis and retention.</strong> We rely on consent for full analytics. Only where
          permitted after assessment do we rely on our legitimate interest in measuring site performance
          for limited cookieless statistics. Where permission is required, we wait for it. Google and
          Microsoft process information under their respective terms and may process it abroad.
          <a href="https://support.google.com/analytics/answer/7667196"> Standard GA4 retention settings</a> for
          event and user data are two or fourteen months. Aggregate reports can last longer.
          <a href="https://learn.microsoft.com/en-us/clarity/faq/"> Clarity recordings</a> are generally available
          for 30 days. Saved recordings and aggregated reports may have longer retention periods.
          Contact us for information about your data or to object to processing.
        </p>
        <h2>Calls, messages and other websites</h2>
        <p>
          If you choose to contact us by phone, email or{' '}
          <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp</a>, we receive the contact details
          and messages you share. When a scheduling calendar is available,{' '}
          <a href="https://calendly.com/privacy">Calendly</a> may process browser and booking information.
          Client websites linked from our portfolio have their own privacy policies.
        </p>
        <h2>Why we use information and how long we keep it</h2>
        <p>
          We use enquiry information to take steps you request before a contract and to provide agreed
          services. We rely on our legitimate interests in running and securing this site, and on the analytics choices and legal bases described above. We may also need to keep records to meet legal obligations or resolve
          disputes.
        </p>
        <p>
          We retain correspondence as needed to handle your enquiry, support the project and meet those
          obligations. The providers described above may process information outside your country, including
          in India and the United States. Their retention periods depend on their services and account
          settings.
        </p>
        <h2>Your choices and rights</h2>
        <p>
          Depending on where you live, you may ask to access, correct, delete or receive a copy of your
          information, restrict or object to processing, or complain to your local data protection authority.
          Email <a href="mailto:support@lorvixsolutions.in">support@lorvixsolutions.in</a> with your request.
          We may need to confirm your identity before acting on it.
        </p>
      </article>
    </main>
  )
}
