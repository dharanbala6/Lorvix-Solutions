import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { Link } from 'react-router-dom';
import {
  CheckCircle, ArrowRight, Globe, Smartphone, Zap,
  Palette, Code, Clock, ExternalLink, MessageCircle,
  Phone, TrendingUp, Shield, Search, Star, ChevronRight
} from 'lucide-react';
import ptlogo from '../assets/pt-160.png';
import sclogo from '../assets/sc-160.png';
import webPortfolioImage from '../assets/web-portfolio.jpg';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.remove('lx-hidden');
        el.classList.add('lx-revealed');
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const portfolio = [
  {
    name: 'Pavithra Travels',
    url: 'https://pavithratravels.com',
    industry: 'Travel & Tourism',
    location: 'Travel services',
    desc: 'A travel website with package pages, enquiry flows, and mobile-first layouts designed to convert trip research into booking conversations.',
    outcome: 'Clear travel enquiries through a focused web presence',
    built: ['Responsive tour package listings','Multi-destination image showcase','WhatsApp one-tap integration','Mobile-first, fast-loading pages','Google-indexed content structure'],
    grad: 'linear-gradient(135deg,#1d4ed8 0%,#0ea5e9 100%)',
    accent: '#2563eb', check: '#60a5fa', init: 'PT',
    logo: ptlogo,
    logoWidth: 160,
    logoHeight: 144,
  },
  {
    name: 'Spectrum Cutting Tools',
    url: 'https://spectrumcuttingtools.com',
    industry: 'Industrial Manufacturing · B2B',
    location: 'Industrial catalogue',
    desc: 'A B2B catalogue website that presents industrial products clearly for buyers, dealers, and procurement teams.',
    outcome: 'Structured product discovery for serious buyers',
    built: ['Full product catalogue with categories','Professional brand identity design','B2B enquiry & quote request forms','Optimised for industry search terms','Trust-building about & certification sections'],
    grad: 'linear-gradient(135deg,#6d28d9 0%,#a855f7 100%)',
    accent: '#7c3aed', check: '#c084fc', init: 'SC',
    logo: sclogo,
    logoWidth: 160,
    logoHeight: 129,
  },
  {
    name: 'Pixel Frames',
    url: 'https://pixelframes.co.in',
    industry: 'Creative Services',
    location: 'Portfolio website',
    desc: 'A clean portfolio-led website that helps a creative brand present services, visuals, and enquiry paths with confidence.',
    outcome: 'Portfolio-first experience for brand trust',
    built: ['Portfolio structure','Service positioning','Fast mobile pages','Enquiry flow','Professional visual presentation'],
    grad: 'linear-gradient(135deg,#0f172a 0%,#2563eb 100%)',
    accent: '#2563eb', check: '#60a5fa', init: 'PF',
    logo: 'https://pixelframes.co.in/favicon.ico',
    logoWidth: 96,
    logoHeight: 96,
  },
  {
    name: 'NanoTech PVD',
    url: 'https://nanotechpvd.in',
    industry: 'Industrial Coatings',
    location: 'Technical service website',
    desc: 'A focused industrial website that explains coating services, technical capability, and lead paths for commercial buyers.',
    outcome: 'Technical service clarity for B2B enquiries',
    built: ['Service pages','Industrial positioning','Buyer-focused copy','Mobile-ready layout','Clear contact paths'],
    grad: 'linear-gradient(135deg,#0f766e 0%,#0f172a 100%)',
    accent: '#0f766e', check: '#14b8a6', init: 'NT',
    logo: 'https://nanotechpvd.in/favicon.ico',
    logoWidth: 96,
    logoHeight: 96,
  },
];

const globalTrust = [
  {
    icon: <Clock className="h-6 w-6" />,
    title: 'Timezone overlap management',
    desc: 'We plan working windows for US, UK, Canada, Australia, and Europe with async updates, milestone reviews, and written next steps.',
  },
  {
    icon: <MessageCircle className="h-6 w-6" />,
    title: 'English-fluent communication',
    desc: 'Clear business English, direct project discussion, practical status updates, and no confusing handoffs between sales and delivery.',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'IP protection and confidentiality',
    desc: 'NDA-ready collaboration, client-owned source code, secure credential handling, and controlled access to project materials.',
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: 'Corporate and industrial security',
    desc: 'HTTPS-ready builds, protected admin areas, role-aware workflows, backup planning, form security, and privacy-conscious data handling.',
  },
];

const services = [
  { icon: <Globe className="h-6 w-6"/>,    title:'Custom Website Design',      desc:'Tailored to your brand, industry, and business goals. Every element designed to convert — not just look good.' },
  { icon: <Smartphone className="h-6 w-6"/>,title:'Mobile-First Development',   desc:'Over 70% of your clients will visit on a phone. Every page is pixel-perfect on every screen.' },
  { icon: <Zap className="h-6 w-6"/>,       title:'Speed Optimised',            desc:'Fast-loading pages rank higher on Google and keep visitors engaged instead of bouncing away.' },
  { icon: <Search className="h-6 w-6"/>,    title:'SEO Ready from Day One',     desc:'Proper structure, meta tags, and content so Google finds your business and puts you in front of clients.' },
  { icon: <MessageCircle className="h-6 w-6"/>,title:'WhatsApp & Lead Forms',  desc:'One-tap WhatsApp buttons and smart enquiry forms that actually get filled in by real prospects.' },
  { icon: <Clock className="h-6 w-6"/>,     title:'Lifetime Maintenance',       desc:'Updates, changes, security — all handled by us so you can focus entirely on running your business.' },
];

const process = [
  { step:'01', title:'Free Consultation',   desc:'We learn your business goals, industry, and budget. Our goal is to provide an affordable solution that fits your needs.' },
  { step:'02', title:'Design & Approval',   desc:'We design your website and share it for your feedback before writing a single line of code.' },
  { step:'03', title:'Build & Test',        desc:'Clean development, tested on all devices, fully QA-checked — ready to impress on day one.' },
  { step:'04', title:'Launch & Support',    desc:"We go live and stay with you. Changes, updates, issues — we handle it. That's the Lorvix promise." },
];

export default function WebDevelopment() {
  const h1Ref    = useReveal();
  const port1    = useReveal();
  const port2    = useReveal();
  const port3    = useReveal();
  const port4    = useReveal();
  const svcRef   = useReveal();
  const procRef  = useReveal();
  const ctaRef   = useReveal();

  const webDevSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Global Web Development Services for Startups, Corporates, and Manufacturers",
      "provider": { "@id": "https://lorvixsolutions.in/#organization" },
      "description": "International web development services for startups, small corporates, and manufacturing companies that need professional websites, MVPs, B2B portals, workflow tools, and practical SEO foundations.",
      "areaServed": ["United States", "United Kingdom", "Canada", "Australia", "Europe", "Worldwide"],
      "audience": [
        { "@type": "BusinessAudience", "name": "Tech founders and startup teams" },
        { "@type": "BusinessAudience", "name": "Small corporate marketing and operations teams" },
        { "@type": "BusinessAudience", "name": "Manufacturing companies and B2B operations teams" }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Global B2B Web Development Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "MVP web development", "description": "Rapid MVP websites, SaaS dashboards, landing pages, and founder-ready product workflows." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Corporate website redesign", "description": "Professional redesigns, service pages, security foundations, and conversion-focused corporate websites." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Manufacturing website and B2B portal development", "description": "Product catalogues, RFQ workflows, client portals, inventory web tools, and operational dashboards." } },
          ...services.map((s) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": s.title,
              "description": s.desc
            }
          }))
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Global Web Development Portfolio",
      "numberOfItems": portfolio.length,
      "itemListElement": portfolio.map((p, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": p.name,
        "url": p.url,
        "description": p.desc
      }))
    }
  ];

  return (
    <div className="lx-root min-h-screen bg-white">
      <SEOHead 
        title="Global Web Development Services | B2B Websites, MVPs & Portals"
        description="International web development services for startups, small corporates, and manufacturing companies needing websites, MVPs, B2B portals, and secure web tools."
        canonical="https://lorvixsolutions.in/web-development"
        keywords="global web development services, MVP web development agency, B2B customer portal development, corporate website redesign agency, manufacturing website development company"
        schema={webDevSchema}
      />
      <Header />
      <main>

      {/* ════ HERO ════ */}
      <section className="relative overflow-hidden bg-white pt-10 pb-12 lg:pt-12 lg:pb-14">
        <div className="hidden absolute -top-40 -right-40 w-[580px] h-[580px] rounded-full opacity-25 pointer-events-none"
          style={{ background:'radial-gradient(circle,#93c5fd,#c4b5fd 60%,transparent 80%)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.85fr)] gap-10 items-center">
          <div ref={h1Ref} className="lx-hidden max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-wider">
              <span className="relative lx-pulse-dot w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
              Global Website Design
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[4.5rem] font-semibold text-slate-950 leading-[1] mb-5 tracking-tight">
              Strategic Websites <span className="lx-grad-text">Built to Convert</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-500 mb-7 max-w-[520px] leading-relaxed">
              We build <strong>fast, professional websites</strong> that explain your offer clearly, support global search visibility, and make it easy for qualified buyers to start a conversation.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button asChild size="lg"
                className="bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-90 font-extrabold text-base px-10 transition-all hover:scale-105 rounded-xl shadow-xl shadow-blue-200/60">
                <Link to="/contact">Request a Proposal <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <a href="https://wa.me/919884948383" target="_blank" rel="noopener noreferrer"
                className="lx-wa-btn inline-flex items-center justify-center gap-2 border-2 border-emerald-400 text-emerald-700 hover:bg-emerald-50 font-bold text-base px-8 py-3 rounded-lg transition-all">
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap gap-5 text-sm text-slate-500">
              {['Free consultation','1–4 weeks delivery','Lifetime support included'].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-500" /> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="hidden absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-200/70 via-white to-violet-200/70 blur-2xl opacity-80" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <img
                  src={webPortfolioImage}
                  alt="Lorvix Solutions website portfolio preview"
                  width={1200}
                  height={800}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-[420px] w-full object-cover"
                />
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50" aria-label="Website service guides">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-600 mb-3">Plan your website</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Strategy guides for serious website projects
              </h2>
              <p className="text-slate-500 leading-relaxed">
                If you are comparing agencies, planning a budget, or checking whether your industry needs a specific website structure, these guides give you a clearer starting point.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['Website Strategy', '/website-design-agency', 'How we plan credible websites for qualified enquiries.'],
                ['Business Websites', '/business-website-development', 'Website structures for services, B2B, creative brands, and more.'],
              ].map(([title, href, text]) => (
                <Link key={href} to={href} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-md shadow-slate-100 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100">
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">{title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">{text}</p>
                  <span className="inline-flex items-center text-sm font-bold text-blue-600">
                    Read guide <ArrowRight className="ml-1.5 h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ PORTFOLIO ════ */}
      <section className="py-24 bg-white" aria-label="Portfolio of delivered websites">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-600 mb-3">Our Portfolio · All Live & Verified</p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              See Exactly What We Deliver
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Click "Visit Site" on any card — you'll land on the real, live website we built.
              Every feature listed below is actually there.
            </p>
          </div>

          <div className="space-y-10">
            {portfolio.map((p, i) => {
              const ref = [port1, port2, port3, port4][i];
              return (
                <div key={i} ref={ref} className="lx-hidden group rounded-2xl border border-slate-200 overflow-hidden bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-lg">
                  <div className="grid grid-cols-1 lg:grid-cols-5">
                    {/* Visual */}
                    <div className="lg:col-span-2 min-h-[240px] flex flex-col items-center justify-center relative overflow-hidden p-10"
                      style={{ background: p.grad }}>
                      <div className="absolute inset-0 opacity-15"
                        style={{ backgroundImage:'radial-gradient(circle at 1.5px 1.5px,rgba(255,255,255,.9) 1.5px,transparent 0)', backgroundSize:'18px 18px' }} />
                      <div className="w-20 h-20 rounded-2xl bg-white p-3 flex items-center justify-center mb-4 z-10 shadow-lg shadow-white/30">
                        <img
                          src={p.logo}
                          alt={p.name}
                          width={p.logoWidth}
                          height={p.logoHeight}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <p className="text-white font-extrabold text-2xl text-center z-10">{p.name}</p>
                      <p className="text-white/70 text-sm z-10 mt-1 text-center">{p.industry}</p>
                      <p className="text-white/50 text-xs z-10 mt-0.5">{p.location}</p>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3 p-8 md:p-10 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: p.accent }}>{p.industry}</p>
                            <h3 className="text-2xl font-extrabold text-slate-900">{p.name}</h3>
                          </div>
                          <a href={p.url} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-bold border-2 rounded-xl px-5 py-2.5 transition-all hover:scale-105 flex-shrink-0"
                            style={{ color: p.accent, borderColor: p.accent + '55', background: p.accent + '0a' }}>
                            View Live Site <ExternalLink className="h-4 w-4" />
                          </a>
                        </div>

                        <p className="text-slate-500 leading-relaxed mb-5">{p.desc}</p>

                        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl px-4 py-2 text-sm font-semibold mb-6">
                          <TrendingUp className="h-4 w-4 flex-shrink-0" /> {p.outcome}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
                          {p.built.map((f, fi) => (
                            <div key={fi} className="flex items-start gap-2">
                              <CheckCircle className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: p.check }} />
                              <span className="text-sm text-slate-700">{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-14">
            <p className="text-lg text-slate-500 mb-5">Ready to build something credible?</p>
            <Button asChild size="lg"
              className="lx-btn-shine text-base font-bold px-12 bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-90 shadow-xl shadow-blue-200/60 transition-all hover:scale-105">
              <Link to="/contact">Request a Website Proposal <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ════ SERVICES ════ */}
      <section className="py-24 bg-slate-50" aria-label="International project trust and security">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-600 mb-3">Built for Global Clients</p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              International Web Development Without Local Agency Overhead
            </h2>
            <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed">
              Lorvix Solutions supports startups, small corporates, and manufacturing companies in the US, UK, Canada, Australia, Europe, and remote-first markets with clear delivery standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {globalTrust.map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
                  {item.icon}
                </div>
                <h3 className="mb-3 text-xl font-extrabold text-slate-950">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" style={{ background:'linear-gradient(135deg,#f0f7ff,#f5f3ff)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={svcRef} className="lx-hidden">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[.15em] text-violet-600 mb-3">What's Included</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
                Everything Your Website Needs to Succeed
              </h2>
              <p className="text-slate-500 text-lg max-w-xl mx-auto">Every service below is included — not an upsell.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => (
                <div key={i} className="lx-why-card bg-white rounded-2xl p-7 border border-blue-50 shadow-md"
                  style={{ animationDelay:`${i*.08}s` }}>
                  <div className="why-icon w-12 h-12 rounded-xl flex items-center justify-center text-white mb-5"
                    style={{ background:'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
                    {s.icon}
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-lg mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ PROCESS ════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={procRef} className="lx-hidden">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-600 mb-3">How It Works</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
                From First Call to Live Website
              </h2>
              <p className="text-slate-500 text-lg max-w-xl mx-auto">Transparent, simple, no surprises — you're involved at every step.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((p, i) => (
                <div key={i} className="lx-why-card relative rounded-2xl p-7 border border-blue-100 shadow-md"
                  style={{ background:'linear-gradient(135deg,#eff6ff,#f5f3ff)', animationDelay:`${i*.1}s` }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-xl mb-5 shadow-lg shadow-blue-200"
                    style={{ background:'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
                    {p.step}
                  </div>
                  {i < process.length - 1 && (
                    <div className="hidden lg:block absolute top-10 -right-3 z-10">
                      <ChevronRight className="h-5 w-5 text-blue-300" />
                    </div>
                  )}
                  <h3 className="font-extrabold text-slate-900 text-lg mb-3">{p.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ CTA ════ */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ctaRef} className="lx-hidden">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm md:p-16">
              <div className="relative">
                <Star className="h-10 w-10 mx-auto mb-4" style={{ color:'#fde68a', fill:'#fde68a' }} />
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-5 tracking-tight">
                  Ready for a sharper web presence?
                </h2>
                <p className="text-lg text-slate-500 mb-3 max-w-2xl mx-auto leading-relaxed">
                  Share your scope and we will map the pages, structure, content gaps, and realistic launch path before quoting.
                </p>
                <p className="text-slate-500 text-sm mb-10">Clear scope. Practical timeline. Measured execution.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg"
                    className="bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-90 font-extrabold text-base px-10 transition-all hover:scale-105 rounded-xl">
                    <Link to="/contact">Request a Proposal <ArrowRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <a href="https://wa.me/919884948383" target="_blank" rel="noopener noreferrer"
                    className="lx-wa-btn inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base px-10 py-3 rounded-lg shadow-xl transition-colors">
                    <MessageCircle className="h-5 w-5" /> WhatsApp Now
                  </a>
                </div>
                <p className="text-slate-500 text-sm mt-7">
                  <Phone className="inline h-3.5 w-3.5 mr-1" />+91 98849 48383 · +91 72001 59832 · Remote collaboration available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
