import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ExternalLink, ArrowRight } from 'lucide-react';

const portfolio = [
  { name: 'Pavithra Travels', url: 'https://pavithratravels.com', tag: 'Travel & Tourism' },
  { name: 'Spectrum Cutting Tools', url: 'https://spectrumcuttingtools.com', tag: 'Manufacturing' },
  { name: 'Pixel Frames', url: 'https://pixelframes.co.in', tag: 'Creative Services' },
  { name: 'NanoTech PVD', url: 'https://nanotechpvd.in', tag: 'Industrial Coatings' },
];

const serviceLinks = [
  ['Website Strategy', '/website-design-agency'],
  ['Business Websites', '/business-website-development'],
  ['Portfolio', '/web-development'],
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-slate-950 font-semibold text-xl mb-1">Ready for a sharper web presence?</p>
            <p className="text-slate-950 text-sm">Professional websites - custom software - clear proposal before build</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="https://wa.me/919884948383" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-all hover:scale-105">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <Link to="/contact"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 hover:opacity-90">
              Proposal <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center p-1 shadow-sm">
                <img
                  src="/logo-96.png"
                  alt="Lorvix Solutions Logo"
                  width={96}
                  height={127}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <span
                className="text-[17px] font-extrabold"
                style={{
                  background: '#2563eb',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Lorvix Solutions
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5 text-slate-950">
              Professional website design and custom software for brands that need credibility, speed, search visibility, and clear enquiry paths.
            </p>
            <div className="flex gap-3">
              <a href="https://wa.me/919884948383" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100">
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
              <a href="tel:+919884948383"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-100">
                <Phone className="h-3.5 w-3.5" /> Call Us
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-slate-950 font-bold mb-4 text-sm uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2.5">
              {[['Home', '/'], ['Our Portfolio', '/web-development'], ['Lorvix Billing', '/lorvix-billing'], ['Contact Us', '/contact']].map(([label, href]) => (
                <li key={href}><Link to={href} className="text-sm text-slate-950 transition-colors hover:text-blue-700">{label}</Link></li>
              ))}
            </ul>
            <h3 className="text-slate-950 font-bold mt-7 mb-4 text-sm uppercase tracking-wider">Website Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map(([label, href]) => (
                <li key={href}><Link to={href} className="text-sm text-slate-950 transition-colors hover:text-blue-700">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-slate-950 font-bold mb-4 text-sm uppercase tracking-wider">Live Portfolio</h3>
            <ul className="space-y-3">
              {portfolio.map(site => (
                <li key={site.url}>
                  <a href={site.url} target="_blank" rel="noopener noreferrer"
                    className="group flex items-start gap-2 text-slate-950 transition-colors hover:text-blue-700">
                    <ExternalLink className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-blue-500 group-hover:text-blue-700" />
                    <div>
                      <div className="text-sm font-medium">{site.name}</div>
                      <div className="text-[11px] text-slate-950">{site.tag}</div>
                      <div className="text-[11px] font-semibold text-blue-600">View Live Site</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-slate-950 font-bold mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <div className="space-y-3">
              <a href="mailto:support@lorvixsolutions.in"
                className="flex items-start gap-2.5 text-sm text-slate-950 transition-colors hover:text-blue-700">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0 text-blue-500" />
                support@lorvixsolutions.in
              </a>
              <a href="tel:+919884948383"
                className="flex items-start gap-2.5 text-sm text-slate-950 transition-colors hover:text-blue-700">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-blue-500" />
                <div><div>+91 98849 48383</div><div>+91 72001 59832</div></div>
              </a>
              <div className="flex items-center gap-2.5 text-sm text-slate-950">
                <MapPin className="h-4 w-4 flex-shrink-0 text-blue-500" />
                Remote collaboration available
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-3 pt-6">
          <p className="text-xs text-slate-950">© 2025-2026 Lorvix Solutions. All rights reserved.</p>
          <p className="text-xs text-slate-950">Website design - custom software - conversion-focused pages</p>
        </div>
      </div>
    </footer>
  );
}
