import { MapPin, Phone, Mail, Clock, Shield, TrendingUp } from 'lucide-react';

interface FooterProps {
  setRoute: (page: string, param?: string) => void;
}

export default function Footer({ setRoute }: FooterProps) {
  const handleNavClick = (page: string, param?: string) => {
    setRoute(page, param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [
    { label: 'Project Reports', page: 'project-reports' },
    { label: 'Financial Documentation', page: 'financial-documentation' },
    { label: 'Funding & NGO Reports', page: 'funding-ngo' },
    { label: 'Registrations & Compliance', page: 'registrations-compliance' }
  ];

  const quickLinks = [
    { label: 'About BHA', page: 'about' },
    { label: 'Sample Projects', page: 'samples' },
    { label: 'Financial Blog', page: 'blog' },
    { label: 'Get In Touch', page: 'contact' }
  ];

  const legalLinks = [
    { label: 'Privacy Policy', page: 'privacy' },
    { label: 'Terms & Conditions', page: 'terms' }
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 font-sans border-t border-slate-800">
      
      {/* Upper Footer section with complete address */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Description */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <img 
              src="/assets/images/logo_bharat_high_1783145041726.jpg" 
              alt="Bharat High Associates Logo" 
              className="w-9 h-9 object-contain rounded-lg bg-white p-0.5"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-lg font-bold text-white tracking-tight">
              Bharat High Associates
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Experienced corporate consultants preparing professional, bank-compliant project reports, CMA data, subsidy applications, and business registrations for clients across India.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50">
            <Clock className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Mon - Sat: 10:00 AM – 8:00 PM</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div>
          <h4 className="text-white font-display text-sm font-semibold uppercase tracking-wider mb-4">
            Services Categories
          </h4>
          <ul className="space-y-2.5 text-sm">
            {categories.map((cat) => (
              <li key={cat.page}>
                <button
                  onClick={() => handleNavClick(cat.page)}
                  className="hover:text-blue-400 transition-colors focus:outline-none text-left"
                >
                  {cat.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-display text-sm font-semibold uppercase tracking-wider mb-4">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.page}>
                <button
                  onClick={() => handleNavClick(link.page)}
                  className="hover:text-blue-400 transition-colors focus:outline-none text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Address and Contacts */}
        <div className="space-y-4">
          <h4 className="text-white font-display text-sm font-semibold uppercase tracking-wider mb-4">
            Head Office
          </h4>
          <div className="space-y-3.5 text-sm">
            <div className="flex gap-2.5">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <p className="text-slate-400 leading-normal">
                Flat No. 105, Rajveer Heights,<br />
                Near JSPM College Gate No. 1,<br />
                Mokarwadi, Narhe, Pune,<br />
                Maharashtra – 411046
              </p>
            </div>
            <div className="flex gap-2.5">
              <Phone className="w-4 h-4 text-blue-500 shrink-0 mt-1" />
              <div className="text-slate-400">
                <a href="tel:+917350040406" className="hover:text-white block">7350040406</a>
                <a href="tel:+918459077495" className="hover:text-white block mt-0.5">8459077495</a>
              </div>
            </div>
            <div className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-blue-500 shrink-0" />
              <a href="mailto:bharathighassociates@gmail.com" className="hover:text-white text-slate-400">
                bharathighassociates@gmail.com
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Lower bar with terms and sitemaps */}
      <div className="bg-slate-950 py-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Bharat High Associates. All Rights Reserved. Designed for Professional Bank Appraisals.
          </div>
          
          <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
            {legalLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className="text-xs text-slate-500 hover:text-slate-400 transition-colors focus:outline-none"
              >
                {link.label}
              </button>
            ))}
            <div className="flex items-center gap-1 text-slate-600 text-xs">
              <Shield className="w-3.5 h-3.5 text-blue-600" />
              <span>SSL Secured Files</span>
            </div>
          </div>
        </div>
      </div>
      
    </footer>
  );
}
