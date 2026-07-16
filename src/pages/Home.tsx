import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import {
  ArrowRight, CheckCircle, Star, Globe, ExternalLink,
  Phone, MessageCircle, TrendingUp, Clock, Award,
  Users, Zap, Shield, ChevronRight
} from 'lucide-react';
import ptlogo from '../assets/pt-160.png';
import sclogo from '../assets/sc-160.png';

/* ─── Animation styles injected once ─── */
const STYLES = `
.lx-root * { font-family: "Aptos", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
.lx-root h1, .lx-root h2, .lx-root h3 {
  font-family: "Aptos Display", "Aptos", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  letter-spacing: -0.01em;
}

@keyframes lx-float {
  0%,100% { transform: translateY(0px); }
  50%      { transform: translateY(-14px); }
}
@keyframes lx-floatB {
  0%,100% { transform: translateY(0px) rotate(0deg); }
  50%      { transform: translateY(-9px) rotate(3deg); }
}
@keyframes lx-pulse-ring {
  0%   { transform: scale(1); opacity: .6; }
  100% { transform: scale(2.2); opacity: 0; }
}
@keyframes lx-shimmer {
  0%   { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}
@keyframes lx-fadeUp {
  from { opacity:0; transform:translateY(32px); }
  to   { opacity:1; transform:translateY(0); }
}
@keyframes lx-slideLeft {
  from { opacity:0; transform:translateX(40px); }
  to   { opacity:1; transform:translateX(0); }
}
@keyframes lx-gradient {
  0%,100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
@keyframes lx-countup {
  from { opacity:0; transform:scale(.7); }
  to   { opacity:1; transform:scale(1); }
}

.lx-revealed { animation: lx-fadeUp .65s cubic-bezier(.22,1,.36,1) both; }
.lx-revealed-right { animation: lx-slideLeft .65s cubic-bezier(.22,1,.36,1) both; }
.lx-hidden { opacity:0; transform:translateY(32px); }
.lx-hidden-right { opacity:0; transform:translateX(40px); }

.lx-float  { animation: lx-float  4s ease-in-out infinite; }
.lx-floatB { animation: lx-floatB 5s ease-in-out infinite; }

.lx-btn-shine {
  position: relative; overflow: hidden;
}
.lx-btn-shine::after {
  content: none;
  position: absolute;
  top: 0; left: -100%;
  width: 60%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.25), transparent);
  animation: lx-shimmer 2.4s infinite;
}

.lx-grad-text {
  color: #1d4ed8;
}

.lx-card-hover {
  transition: transform .3s cubic-bezier(.22,1,.36,1),
              box-shadow .3s ease, border-color .3s ease;
}
.lx-card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 40px rgba(15,23,42,.12);
  border-color: #cbd5e1 !important;
}

.lx-port-card {
  transition: transform .35s cubic-bezier(.22,1,.36,1),
              box-shadow .35s ease, border-color .3s ease;
  cursor: pointer;
}
.lx-port-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 44px rgba(15,23,42,.14);
}
.lx-port-card .port-shine {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,.06) 0%, transparent 60%);
  opacity: 0; transition: opacity .3s;
}
.lx-port-card:hover .port-shine { opacity: 1; }
.lx-port-card .port-arrow {
  transform: translateX(0); transition: transform .3s;
}
.lx-port-card:hover .port-arrow { transform: translateX(5px); }

.lx-wa-btn {
  transition: transform .2s, box-shadow .2s;
}
.lx-wa-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(34,197,94,.35);
}

.lx-why-card {
  transition: transform .3s cubic-bezier(.22,1,.36,1),
              box-shadow .3s ease;
}
.lx-why-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 34px rgba(15,23,42,.12);
}
.lx-why-card:hover .why-icon {
  transform: scale(1.1) rotate(-3deg);
}
.why-icon {
  transition: transform .3s cubic-bezier(.22,1,.36,1);
}

.lx-pulse-dot::before {
  content: none;
  position: absolute;
  width: 100%; height: 100%;
  border-radius: 50%;
  background: #3b82f6;
  animation: lx-pulse-ring 1.6s ease-out infinite;
}
`;

/* ─── Scroll reveal hook ─── */
function useReveal(options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.remove('lx-hidden', 'lx-hidden-right');
        el.classList.add('lx-revealed');
        obs.disconnect();
      }
    }, { threshold: 0.12, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function useRevealRight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.remove('lx-hidden-right');
        el.classList.add('lx-revealed-right');
        obs.disconnect();
      }
    }, { threshold: 0.12 });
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
    desc: 'A travel website with package pages, enquiry flows, and mobile-first layouts designed to convert trip research into booking conversations.',
    result: 'Clear travel enquiries through a focused web presence',
    features: ['Tour package listings', 'Online enquiry forms', 'Mobile optimised', 'SEO ready'],
    grad: 'linear-gradient(135deg,#1d4ed8,#0ea5e9)',
    accent: '#2563eb',
    check: '#60a5fa',
    init: 'PT',
    logo: ptlogo,
    logoWidth: 160,
    logoHeight: 144,
  },
  {
    name: 'Spectrum Cutting Tools',
    url: 'https://spectrumcuttingtools.com',
    industry: 'Industrial Manufacturing',
    desc: 'A B2B catalogue website that presents industrial products clearly for buyers, dealers, and procurement teams.',
    result: 'Structured product discovery for serious buyers',
    features: ['Product catalogue', 'B2B enquiry forms', 'Brand authority', 'Fast pages'],
    grad: 'linear-gradient(135deg,#6d28d9,#a855f7)',
    accent: '#7c3aed',
    check: '#c084fc',
    init: 'SC',
    logo: sclogo,
    logoWidth: 160,
    logoHeight: 129,
  },
  {
    name: 'Pixel Frames',
    url: 'https://pixelframes.co.in',
    industry: 'Creative Services',
    desc: 'A clean portfolio-led website that helps a creative brand present services, visuals, and enquiry paths with confidence.',
    result: 'Portfolio-first experience for brand trust',
    features: ['Portfolio structure', 'Service positioning', 'Fast mobile pages', 'Enquiry flow'],
    grad: 'linear-gradient(135deg,#0f172a,#2563eb)',
    accent: '#2563eb',
    check: '#60a5fa',
    init: 'PF',
    logo: 'https://pixelframes.co.in/favicon.ico',
    logoWidth: 96,
    logoHeight: 96,
  },
  {
    name: 'NanoTech PVD',
    url: 'https://nanotechpvd.in',
    industry: 'Industrial Coatings',
    desc: 'A focused industrial website that explains coating services, technical capability, and lead paths for commercial buyers.',
    result: 'Technical service clarity for B2B enquiries',
    features: ['Service pages', 'Industrial positioning', 'Buyer-focused copy', 'Mobile-ready layout'],
    grad: 'linear-gradient(135deg,#0f766e,#0f172a)',
    accent: '#0f766e',
    check: '#14b8a6',
    init: 'NT',
    logo: 'https://nanotechpvd.in/favicon.ico',
    logoWidth: 96,
    logoHeight: 96,
  },
];

const whyUs = [
  { icon: <TrendingUp className="h-6 w-6" />, title: 'Conversion-Led Structure', desc: 'Pages are planned around buyer questions, trust signals, service clarity, and the next action.' },
  { icon: <Award className="h-6 w-6" />, title: 'Verifiable Portfolio', desc: 'Review live projects and see how the layouts, copy, speed, and enquiry paths work in context.' },
  { icon: <Shield className="h-6 w-6" />, title: 'Reliable Support', desc: 'Launch is not the finish line. We stay available for updates, fixes, and practical guidance.' },
  { icon: <Users className="h-6 w-6" />, title: 'Direct Collaboration', desc: 'You work directly with the builder, so decisions are faster and details do not get lost.' },
];

const targetMarkets = [
  {
    icon: <Zap className="h-6 w-6" />,
    title: 'Tech Startups',
    desc: 'MVP web development, SaaS dashboards, landing pages, admin panels, and scalable product foundations for founders who need speed without heavy overhead.',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Small Corporates',
    desc: 'Corporate website redesign, secure business websites, workflow automation tools, and professional branding for teams modernizing outdated digital systems.',
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: 'Manufacturing Companies',
    desc: 'Manufacturing website development, B2B customer portals, product catalogues, RFQ flows, inventory tools, and operational web systems.',
  },
];

export default function Home() {
  useEffect(() => {
    const el = document.getElementById('lx-styles');
    if (!el) {
      const s = document.createElement('style');
      s.id = 'lx-styles'; s.textContent = STYLES;
      document.head.appendChild(s);
    }
  }, []);

  const heroRef = useReveal();
  const heroRight = useRevealRight();
  const portRef = useReveal();
  const whyRef = useReveal();
  const svcRef = useReveal();
  const ctaRef = useReveal();

  const homeSchema = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Lorvix Solutions Portfolio - Live Websites Delivered",
      "description": "Live websites built by Lorvix Solutions for startups, small corporates, manufacturing companies, creative studios, and B2B brands",
      "numberOfItems": portfolio.length,
      "itemListElement": portfolio.map((p, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": p.name,
        "url": p.url,
        "description": p.desc,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Website Development",
      "provider": { "@id": "https://lorvixsolutions.in/#organization" },
      "name": "Global Web Development for B2B Companies",
      "description": "Professional websites, MVPs, B2B portals, and custom web tools for startups, small corporates, and manufacturing companies that need credibility, speed, and enquiry paths.",
      "areaServed": [
        { "@type": "Country", "name": "United States" },
        { "@type": "Country", "name": "United Kingdom" },
        { "@type": "Country", "name": "Canada" },
        { "@type": "Country", "name": "Australia" },
        { "@type": "AdministrativeArea", "name": "Europe" },
      ],
      "audience": [
        { "@type": "BusinessAudience", "name": "Tech startups" },
        { "@type": "BusinessAudience", "name": "Small corporates" },
        { "@type": "BusinessAudience", "name": "Manufacturing companies" },
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Global B2B Web Development Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "MVP Web Development", "description": "Rapid MVP and SaaS web application development for startup founders." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Corporate Website Redesign", "description": "Professional redesigns for small corporates that need credibility, security, and better enquiries." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Manufacturing Website and B2B Portal Development", "description": "Product catalogues, RFQ workflows, inventory tools, and customer portals for industrial companies." } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How long does it take Lorvix Solutions to build a website?",
          "acceptedAnswer": { "@type": "Answer", "text": "We deliver professional, fully functional websites in 1–4 weeks depending on the complexity and requirements of the project." },
        },
        {
          "@type": "Question",
          "name": "What is the cost of building a website with Lorvix Solutions?",
          "acceptedAnswer": { "@type": "Answer", "text": "Pricing is scoped around page count, content depth, design complexity, integrations, SEO requirements, and launch timeline." },
        },
        {
          "@type": "Question",
          "name": "Does Lorvix Solutions provide ongoing website support?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes, we provide lifetime support for all our website clients. Updates, fixes, security patches, and guidance — whenever you need us." },
        },
        {
          "@type": "Question",
          "name": "Can I see examples of websites built by Lorvix Solutions?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our portfolio includes live websites such as Pavithra Travels, Spectrum Cutting Tools, Pixel Frames, and NanoTech PVD." },
        },
        {
          "@type": "Question",
          "name": "Does Lorvix Solutions work with remote clients?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Projects can be handled remotely through WhatsApp, email, calls, and shared reviews." },
        },
      ],
    },
  ];

  return (
    <div className="lx-root min-h-screen bg-white">
      <SEOHead
        title="Lorvix Solutions | Global Web Development Agency for B2B Companies"
        description="Global web development agency for startups, small corporates, and manufacturing companies. Professional websites, B2B portals, MVPs, and custom web tools."
        canonical="https://lorvixsolutions.in/"
        keywords="global web development agency, B2B website development, MVP web development, corporate website redesign, manufacturing website development"
        schema={homeSchema}
      />
      <Header />

      <main>
        {/* ════ HERO ════ */}
        <section className="relative overflow-hidden bg-white pt-7 pb-10 lg:pt-8 lg:pb-12">

        {/* Decorative blobs */}
        <div className="hidden absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none"
          style={{ background: 'radial-gradient(circle,#93c5fd #c4b5fd 60%,transparent 80%)' }} />
        <div className="hidden absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle,#bfdbfe,transparent 70%)' }} />

        {/* Floating badges (decorative) */}
        <div className="absolute top-10 right-[5%] hidden xl:flex items-center gap-2 bg-white rounded-xl px-4 py-2 shadow-sm border border-slate-200 text-sm font-semibold text-slate-700 z-10">
          <span className="text-green-500">✓</span> Global Delivery Standards
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-8 items-center">

            {/* Left */}
            <div ref={heroRef} className="lx-hidden">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-xs font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-wider">
                <span className="relative lx-pulse-dot w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                Global Website Studio
              </div>

              <h2 className="max-w-[720px] text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.35rem] font-semibold text-slate-950 leading-[1.02] mb-4 tracking-tight">
                High-Trust Websites <br />
                <span className="lx-grad-text">Built to Convert.</span>
              </h2>

              <p className="text-base md:text-lg text-slate-500 mb-5 max-w-[600px] leading-relaxed">
                Lorvix Solutions designs <strong>fast, professional websites</strong> with clear positioning, credible proof, and enquiry paths for service brands, B2B teams, and digital products.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <Button asChild size="lg"
                  className="text-base font-bold px-8 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 shadow-xl shadow-blue-200/60 border-0 transition-all duration-300 hover:shadow-blue-300/70">
                  <Link to="/contact">Request a Website Proposal <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button asChild variant="outline" size="lg"
                  className="text-base font-semibold px-8 border-2 hover:border-blue-400 hover:text-blue-600 transition-all duration-200">
                  <Link to="/web-development">See Live Portfolio <ExternalLink className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                {['Free consultation', 'No hidden charges', 'Lifetime support'].map(t => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-emerald-500" /> {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — stats + contact card */}
            <div ref={heroRight} className="lx-hidden-right flex flex-col gap-3">
              {/* Stats */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <p className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400 mb-3">Our Track Record</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { icon: <Globe className="h-5 w-5" />, label: 'Live portfolio sites', value: '4' },
                    { icon: <Star className="h-5 w-5" />, label: 'Project categories', value: '4' },
                    { icon: <Clock className="h-5 w-5" />, label: 'Average Support Response', value: '2h' },
                    { icon: <Zap className="h-5 w-5" />, label: 'Typical launch range', value: '1-4wk' },
                  ].map((r, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-xl p-3"
                      style={{ background: 'linear-gradient(135deg,#eff6ff,#f5f3ff)' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
                        {r.icon}
                      </div>
                      <div>
                        <div className="text-xl font-extrabold text-slate-900 leading-none" style={{ animation: 'lx-countup .5s ease both', animationDelay: `${i * .1}s` }}>
                          {r.value}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1 leading-tight">{r.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-950 shadow-sm">
                <p className="font-bold text-base mb-1">Talk to us directly</p>
                <p className="text-sm text-slate-500 mb-3">Share your scope and we will respond with practical next steps.</p>
                <div className="flex flex-wrap gap-3">
                  <a href="tel:+919884948383"
                    className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-all duration-200 hover:scale-105 hover:bg-slate-200">
                    <Phone className="h-4 w-4" /> +91 98849 48383
                  </a>
                  <a href="https://wa.me/919884948383" target="_blank" rel="noopener noreferrer"
                    className="lx-wa-btn flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors">
                    <MessageCircle className="h-4 w-4" /> WhatsApp Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ PORTFOLIO ════ */}
      <section className="py-24 bg-white" aria-label="Our portfolio of delivered websites">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={portRef} className="lx-hidden">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-600 mb-3">Selected Work</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Live Projects You Can Inspect
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                Not mockups. Not demos. Real businesses with live websites you can open, inspect, and compare before you talk to us.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {portfolio.map((p, i) => (
                <article key={i}
                  className="lx-port-card group relative rounded-2xl border-2 border-slate-100 overflow-hidden bg-white block"
                  style={{ animationDelay: `${i * .12}s` }}>
                  <div className="port-shine" />

                  {/* Header */}
                  <div className="h-52 flex flex-col items-center justify-center relative pb-10" style={{ background: p.grad }}>
                    <div className="absolute inset-0 opacity-20"
                      style={{ backgroundImage: 'radial-gradient(circle at 1.5px 1.5px,rgba(255,255,255,.8) 1.5px,transparent 0)', backgroundSize: '20px 20px' }} />
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-3 z-10 shadow-md p-2">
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
                    <p className="text-white font-bold text-lg z-10">{p.name}</p>
                    <p className="text-white/70 text-xs z-10 mt-0.5">{p.industry}</p>

                    {/* Result badge */}
                    <div className="absolute bottom-3 left-3 right-3 z-10">
                      <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-3 py-1.5 flex items-center gap-2">
                        <TrendingUp className="h-3.5 w-3.5 text-emerald-300 flex-shrink-0" />
                        <span className="text-white text-[11px] font-semibold">{p.result}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className="text-sm text-slate-500 leading-relaxed mb-5">{p.desc}</p>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-3 mb-5">
                      {p.features.map((f, fi) => (
                        <div key={fi} className="flex items-center gap-1.5">
                          <CheckCircle className="h-3.5 w-3.5 flex-shrink-0" style={{ color: p.check }} />
                          <span className="text-[12px] text-slate-700 font-medium">{f}</span>
                        </div>
                      ))}
                    </div>
                    <a href={p.url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold"
                      style={{ color: p.accent }}>
                      View Live Site
                      <span className="port-arrow"><ChevronRight className="h-4 w-4" /></span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ WHY US ════ */}
      <section className="py-24" style={{ background: 'linear-gradient(135deg,#f0f7ff 0%,#f5f3ff 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={whyRef} className="lx-hidden">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[.15em] text-violet-600 mb-3">Why Lorvix Solutions</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                Built With Restraint,<br className="hidden md:block" /> Designed to Convert
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyUs.map((w, i) => (
                <div key={i} className="lx-why-card bg-white rounded-2xl p-7 border border-blue-50 shadow-md"
                  style={{ animationDelay: `${i * .1}s` }}>
                  <div className="why-icon w-12 h-12 rounded-xl flex items-center justify-center text-white mb-5"
                    style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
                    {w.icon}
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-lg mb-3 leading-tight">{w.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════ SERVICES ════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-600 mb-3">Global B2B Focus</p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              Web Development for Startups, Small Corporates, and Manufacturing Teams
            </h2>
            <p className="text-lg text-slate-500 max-w-3xl mx-auto leading-relaxed">
              Lorvix Solutions supports international clients across the US, UK, Canada, Australia, Europe, and remote-first markets with websites and web tools built for qualified business enquiries.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
            {targetMarkets.map((market) => (
              <article key={market.title} className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
                  {market.icon}
                </div>
                <h3 className="mb-3 text-xl font-extrabold text-slate-950">{market.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{market.desc}</p>
              </article>
            ))}
          </div>

          <div ref={svcRef} className="lx-hidden">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[.15em] text-blue-600 mb-3">Our Services</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">Two Ways We Help Your Business</h2>
              <p className="text-slate-500 text-lg max-w-xl mx-auto">Whether you need a powerful website or smarter invoicing software — we've got you covered.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Web dev */}
              <div className="lx-card-hover relative overflow-hidden rounded-3xl border-2 border-blue-100 p-9 bg-gradient-to-br from-blue-50 to-white group">
                <div className="absolute top-0 right-0 w-60 h-60 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40 pointer-events-none"
                  style={{ background: 'radial-gradient(circle,#bfdbfe,transparent 70%)' }} />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-200"
                    style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
                    <Globe className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-3">Website Development</h3>
                  <p className="text-slate-500 mb-6 leading-relaxed">
                    <strong>Professional website design</strong> and development for brands that need clarity, speed, trust, and measurable enquiry paths.
                    Service businesses, B2B teams, creative studios, and product companies all need a site that feels considered.
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {['Custom design for your industry & brand', 'Mobile-first, blazing fast, Google-ready',
                      'WhatsApp & enquiry form integration', 'Delivered in 1–4 weeks, not months'].map(f => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
                          <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" /> {f}
                        </li>
                      ))}
                  </ul>
                  <Button asChild className="font-bold bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-90 transition-all hover:scale-105">
                    <Link to="/web-development">See Portfolio & Pricing <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>

              {/* Software */}
              <div className="lx-card-hover relative overflow-hidden rounded-3xl border-2 border-violet-100 p-9 bg-gradient-to-br from-violet-50 to-white group">
                <div className="absolute top-0 right-0 w-60 h-60 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40 pointer-events-none"
                  style={{ background: 'radial-gradient(circle,#ddd6fe,transparent 70%)' }} />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-violet-200"
                    style={{ background: 'linear-gradient(135deg,#7c3aed,#2563eb)' }}>
                    <Zap className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-3">Lorvix Billing — Invoicing & Accounting</h3>
                  <p className="text-slate-500 mb-6 leading-relaxed">
                    The complete billing and accounting system. Lorvix Billing automates invoicing, tracks expenses, 
                    calculates tax liability, and monitors profit & loss for your business.
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {['GST invoicing & expense tracking', 'Profit & Loss (P&L) monitoring',
                      'Tax liability & vendor dues', 'Built for growing B2B teams'].map(f => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
                          <CheckCircle className="h-4 w-4 text-violet-500 flex-shrink-0" /> {f}
                        </li>
                      ))}
                  </ul>
                  <Button asChild variant="outline" className="font-bold border-2 border-violet-300 text-violet-700 hover:bg-violet-50 transition-all hover:scale-105 hover:border-violet-500">
                    <Link to="/lorvix-billing">Learn About Lorvix Billing <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ FINAL CTA ════ */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={ctaRef} className="lx-hidden">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm md:p-16">
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-5">
                  <span className="relative lx-pulse-dot w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                  Free Website Scope Review
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-950 mb-5 tracking-tight leading-tight">
                  Build a Website Buyers Can Trust
                </h2>
                <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Send the scope. We will review the structure, pages, content gaps, and realistic launch path before quoting.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg"
                    className="bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-90 font-extrabold text-base px-10 transition-all hover:scale-105 rounded-xl">
                    <Link to="/contact">
                      Request a Proposal
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <a href="https://wa.me/919884948383" target="_blank" rel="noopener noreferrer"
                    className="lx-wa-btn inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base px-10 py-3 rounded-lg transition-colors shadow-xl">
                    <MessageCircle className="h-5 w-5" /> WhatsApp Now
                  </a>
                </div>
                <p className="text-slate-500 text-sm mt-7">
                  <Phone className="inline h-3.5 w-3.5 mr-1" />+91 98849 48383 &nbsp;·&nbsp; +91 72001 59832 &nbsp;·&nbsp; Free consultation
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
