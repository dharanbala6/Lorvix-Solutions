import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import {
  ArrowRight,
  CheckCircle,
  Clock,
  ExternalLink,
  Globe,
  MessageCircle,
  Phone,
  Search,
  Shield,
  Star,
  TrendingUp,
} from 'lucide-react';

const baseUrl = 'https://lorvixsolutions.in';
const phone = '+91 98849 48383';
const whatsapp = 'https://wa.me/919884948383';

const focusAreas = [
  'B2B services',
  'Creative studios',
  'SaaS products',
  'Industrial brands',
  'E-commerce',
  'Product catalogues',
  'Professional services',
  'Portfolio websites',
  'Landing pages',
  'Redesigns',
  'Lead generation',
  'Custom software',
];

const industries = [
  'tech startups and SaaS products',
  'small corporate service teams',
  'manufacturing companies',
  'engineering and industrial suppliers',
  'B2B product catalogue businesses',
  'logistics and supply chain teams',
  'professional service firms',
  'export and distribution companies',
  'e-commerce and catalogue brands',
  'operations-led teams needing web tools',
  'companies planning website redesigns',
  'remote-first international businesses',
];

const faqs = [
  {
    q: 'How fast can Lorvix Solutions build a website?',
    a: 'Most business websites are delivered in 1 to 4 weeks after the content, brand details, and scope are confirmed.',
  },
  {
    q: 'Do you work with remote clients?',
    a: 'Yes. Lorvix Solutions works remotely with clients through calls, WhatsApp, email, shared reviews, and clear project milestones.',
  },
  {
    q: 'Can you redesign an old website?',
    a: 'Yes. We can redesign old static websites, improve speed, modernize layouts, fix mobile issues, and rebuild enquiry flows.',
  },
  {
    q: 'Do you provide support after launch?',
    a: 'Yes. Website clients get ongoing support for changes, fixes, guidance, and technical help after launch.',
  },
];

function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${baseUrl}/#organization`,
    name: 'Lorvix Solutions',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}/logo.png`,
    email: 'support@lorvixsolutions.in',
    telephone: '+919884948383',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+919884948383',
      contactType: 'sales',
      areaServed: ['US', 'GB', 'CA', 'AU', 'EU', 'Global'],
      availableLanguage: ['en'],
    },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'Australia' },
      { '@type': 'AdministrativeArea', name: 'Europe' },
    ],
    sameAs: [],
  };
}

function ctaSchema(name: string, description: string, path: string) {
  return [
    localBusinessSchema(),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name,
      serviceType: 'Website design and web development',
      provider: { '@id': `${baseUrl}/#organization` },
      areaServed: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Europe', 'Global'],
      audience: [
        { '@type': 'BusinessAudience', name: 'Tech startups' },
        { '@type': 'BusinessAudience', name: 'Small corporates' },
        { '@type': 'BusinessAudience', name: 'Manufacturing companies' },
      ],
      description,
      url: `${baseUrl}${path}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name, item: `${baseUrl}${path}` },
      ],
    },
  ];
}

function PageShell({
  title,
  description,
  canonical,
  keywords,
  schema,
  eyebrow,
  heading,
  lead,
  children,
}: {
  title: string;
  description: string;
  canonical: string;
  keywords: string;
  schema: Record<string, unknown>[];
  eyebrow: string;
  heading: ReactNode;
  lead: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title={title}
        description={description}
        canonical={canonical}
        keywords={keywords}
        schema={schema}
      />
      <Header />
      <main>
        <section className="relative overflow-hidden bg-white pt-24 pb-20">
          <div className="hidden absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-blue-200/40 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center">
              <div>
                <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-blue-700">
                  <Search className="h-3.5 w-3.5" /> {eyebrow}
                </p>
                <h1 className="mb-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 md:text-5xl lg:text-6xl">
                  {heading}
                </h1>
                <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">{lead}</p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-violet-600 px-8 text-base font-bold shadow-xl shadow-blue-200/70 hover:opacity-90">
                    <Link to="/contact">Request a Proposal <ArrowRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-emerald-400 px-8 py-3 text-base font-bold text-emerald-700 transition-colors hover:bg-emerald-50">
                    <MessageCircle className="h-5 w-5" /> WhatsApp Now
                  </a>
                </div>
              </div>
              <aside className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <p className="mb-4 text-xs font-bold uppercase tracking-[.15em] text-slate-400">Why clients trust us</p>
                <div className="space-y-4">
                  {[
                    ['Global delivery', 'Project updates planned for US, UK, Canada, Australia, and Europe timezones.'],
                    ['Clear English', 'Direct business communication with written milestones and next steps.'],
                    ['IP protection', 'NDA-ready process, client-owned code, and careful credential handling.'],
                    ['Secure foundation', 'HTTPS-ready builds, protected admin flows, and privacy-conscious forms.'],
                  ].map(([label, text]) => (
                    <div key={label} className="flex gap-3">
                      <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                      <div>
                        <p className="font-extrabold text-slate-900">{label}</p>
                        <p className="text-sm leading-relaxed text-slate-500">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 text-slate-950 shadow-sm">
                  <p className="text-sm font-bold">Direct project discussion</p>
                  <a href="tel:+919884948383" className="mt-2 flex items-center gap-2 text-lg font-extrabold text-blue-700">
                    <Phone className="h-4 w-4 text-blue-600" /> {phone}
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}

function ProofSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { icon: <Globe className="h-6 w-6" />, title: 'Portfolio you can verify', text: 'Pavithra Travels, Spectrum Cutting Tools, Pixel Frames, and NanoTech PVD are live websites, not mockups.' },
            { icon: <TrendingUp className="h-6 w-6" />, title: 'Built for enquiries', text: 'Every page structure focuses on trust, proof, speed, calls, forms, and WhatsApp actions.' },
            { icon: <Shield className="h-6 w-6" />, title: 'Serious technical foundation', text: 'Responsive layouts, SEO metadata, schema, analytics readiness, and performance checks are part of delivery.' },
          ].map(item => (
            <div key={item.title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-lg shadow-slate-100">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">{item.icon}</div>
              <h2 className="mb-2 text-xl font-extrabold text-slate-900">{item.title}</h2>
              <p className="leading-relaxed text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[.15em] text-blue-600">Questions clients ask</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Clear answers before you start</h2>
        </div>
        <div className="space-y-4">
          {faqs.map(item => (
            <div key={item.q} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-lg font-extrabold text-slate-900">{item.q}</h3>
              <p className="leading-relaxed text-slate-500">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-950 shadow-sm md:p-14">
          <Star className="mx-auto mb-4 h-10 w-10 fill-yellow-300 text-yellow-300" />
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl">Ready to turn searches into enquiries?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-slate-500">Tell us what your business sells, who you want to reach, and how soon you want to launch. We will suggest the right website structure before quoting.</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-violet-600 px-9 text-base font-extrabold text-white hover:opacity-90">
              <Link to="/contact">Request a Quote <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-9 py-3 text-base font-extrabold text-white hover:bg-emerald-400">
              <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WebsiteDesignAgency() {
  return (
    <PageShell
      title="Website Design Agency for Startups & B2B Companies"
      description="Professional website design agency for startups, B2B services, small corporates, and manufacturing companies targeting international buyers."
      canonical={`${baseUrl}/website-design-agency`}
      keywords="website design agency for startups, B2B website design agency, global web design agency, professional website development, conversion focused websites"
      schema={ctaSchema('Website Design Agency for Startups and B2B Companies', 'Professional website design and web development services for startups, small corporates, and manufacturing companies that need fast, credible, enquiry-focused websites.', '/website-design-agency')}
      eyebrow="Website design agency"
      heading={<>Website design agency for startups, B2B teams, and manufacturing companies</>}
      lead="Lorvix Solutions builds clean, fast, mobile-first websites for international clients who want more trust, better enquiries, and a stronger digital presence without local agency overhead."
    >
      <ProofSection />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[.15em] text-blue-600">Search and conversion coverage</p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Built for global service intent without awkward keyword stuffing</h2>
            <p className="leading-relaxed text-slate-600">The page structure, headings, schema, portfolio proof, and service language are aligned with how buyers search for website design, development, redesign, maintenance, e-commerce, and quote requests.</p>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-xl shadow-slate-100">
            <h3 className="mb-4 text-xl font-extrabold text-slate-900">Project types we support</h3>
            <div className="flex flex-wrap gap-2">
              {focusAreas.map(area => (
                <span key={area} className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">{area}</span>
              ))}
              <span className="rounded-full border border-violet-100 bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700">and more</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-500">We support remote clients across service, creative, B2B, e-commerce, catalogue, and software-led business models.</p>
          </div>
        </div>
      </section>
      <FAQSection />
      <FinalCTA />
    </PageShell>
  );
}

export function BusinessWebsiteDevelopment() {
  return (
    <PageShell
      title="Business Website Development for B2B & Manufacturing Companies"
      description="Business website development for startups, small corporates, manufacturing companies, product catalogues, B2B services, and international lead generation."
      canonical={`${baseUrl}/business-website-development`}
      keywords="business website development, B2B website development, manufacturing website development, corporate website redesign, product catalogue website, startup website design"
      schema={ctaSchema('Business Website Development for B2B Companies', 'Industry-focused business website design for startups, small corporates, manufacturing companies, product catalogues, service businesses, and software-led markets.', '/business-website-development')}
      eyebrow="Industry website development"
      heading={<>Business website development for B2B companies that need trust before the first call</>}
      lead="Different industries and markets need different proof. We plan websites around what buyers check before they call, request a quote, review a product catalogue, or compare suppliers."
    >
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.15em] text-blue-600">Industry coverage</p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-950 md:text-5xl">One strong page, many relevant business intents</h2>
            <p className="leading-relaxed text-slate-600">Instead of thin pages for every industry, this page helps search engines and customers understand the kinds of businesses Lorvix Solutions can serve.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(industry => (
              <div key={industry} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <CheckCircle className="mb-3 h-5 w-5 text-emerald-500" />
                <h3 className="font-extrabold capitalize text-slate-900">{industry}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: <Clock className="h-6 w-6" />, title: 'Fast trust', text: 'Clear service, product, or portfolio sections for quick buyer confidence.' },
            { icon: <MessageCircle className="h-6 w-6" />, title: 'Easy enquiries', text: 'Forms, phone links, and WhatsApp actions placed where visitors are ready.' },
            { icon: <ExternalLink className="h-6 w-6" />, title: 'Proof first', text: 'Project galleries, client examples, certifications, and outcomes where relevant.' },
            { icon: <Search className="h-6 w-6" />, title: 'Search ready', text: 'SEO titles, descriptions, schema, and structure matched to real service demand.' },
          ].map(item => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">{item.icon}</div>
              <h3 className="mb-2 text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <FAQSection />
      <FinalCTA />
    </PageShell>
  );
}
