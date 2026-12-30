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
          Last updated <time dateTime="2026-12-30">30 December 2026</time>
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
          prevent abuse. We store your analytics choice in this browser’s local storage so we can respect it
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
        <h2>Optional analytics and session recordings</h2>
        <p>
          If you select “Allow analytics”, we use{' '}
          <a href="https://policies.google.com/technologies/partner-sites">Google Analytics</a> to understand
          traffic and page visits, and{' '}
          <a href="https://privacy.microsoft.com/en-us/privacystatement">Microsoft Clarity</a> for heatmaps
          and session recordings. These services may use cookies and process device and browser details, page
          addresses, clicks, taps and scrolling. We configure Clarity to mask our enquiry forms.
        </p>
        <p>
          You can decline analytics and still use the site and request a quote. To change your decision, open{' '}
          <a href="#analytics-settings">Analytics settings</a> at the bottom of any page. Withdrawing consent
          stops future tracking in this browser. You can also clear cookies and site data in your browser.
        </p>
        <p>
          With your permission, we remember the first page viewed with analytics enabled in this
          browser tab. We use that page name to understand which services visitors explore before
          enquiring. Our enquiry events exclude the text you submit. We measure reading progress and contact clicks and remember the last guide and recognised campaign in this tab with analytics consent. A guide or project you choose may also appear in your editable enquiry context. WhatsApp opens a suggested message that you can edit before sending.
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
          services. We rely on our legitimate interests in running and securing this site, and on your consent
          for optional analytics. We may also need to keep records to meet legal obligations or resolve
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
