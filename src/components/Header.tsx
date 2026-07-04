import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, ArrowRight, TrendingUp } from 'lucide-react';

interface HeaderProps {
  currentRoute: { page: string; param?: string };
  setRoute: (page: string, param?: string) => void;
}

export default function Header({ currentRoute, setRoute }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Sample Reports', page: 'samples' },
    { label: 'Blog', page: 'blog' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: string) => {
    setRoute(page);
    setIsOpen(false);
  };

  const isActive = (page: string) => {
    if (page === 'home' && currentRoute.page === 'home') return true;
    if (page !== 'home' && currentRoute.page.startsWith(page)) return true;
    // Special mapping for category pages
    if (page === 'services' && [
      'project-reports',
      'financial-documentation',
      'funding-ngo',
      'registrations-compliance'
    ].includes(currentRoute.page)) return true;
    return false;
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-md border-b border-gray-100 py-4'
    }`}>
      {/* Top bar for corporate trust */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-1 font-sans text-gray-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Serving Clients PAN India | All types of business loan project report
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:+917350040406" className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
              <Phone className="w-3.5 h-3.5" /> 7350040406
            </a>
            <a href="tel:+918459077495" className="flex items-center gap-1.5 hover:text-blue-400 transition-colors">
              <Phone className="w-3.5 h-3.5" /> 8459077495
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-1">
        <div className="flex justify-between items-center">
          
          {/* Brand Logo */}
          <button 
            id="header-logo-btn"
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2.5 text-left focus:outline-none group"
          >
            <img 
              src="/assets/images/logo_bharat_high_1783145041726.jpg" 
              alt="Bharat High Associates Logo" 
              className="w-10 h-10 object-contain rounded-lg bg-white p-0.5 border border-slate-100 shadow-sm group-hover:scale-105 transition-transform duration-200"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="block font-display text-xl font-bold text-slate-900 tracking-tight leading-tight">
                Bharat High
              </span>
              <span className="block font-sans text-xs font-semibold text-blue-600 tracking-wider uppercase leading-none">
                Associates
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                id={`nav-item-${item.page}`}
                onClick={() => handleNavClick(item.page)}
                className={`px-4 py-2 rounded-md font-sans text-sm font-medium transition-all duration-200 ${
                  isActive(item.page)
                    ? 'text-blue-700 bg-blue-50/70 font-semibold'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a 
              href="https://wa.me/917350040406?text=Hello%20Bharat%20High%20Associates,%20I%20would%20like%20to%20consult%20about%20your%20services."
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-sm font-semibold shadow-md shadow-emerald-100 transition-all hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              WhatsApp
            </a>
            <button
              id="header-consultation-btn"
              onClick={() => handleNavClick('contact')}
              className="flex items-center gap-1 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-sans text-sm font-semibold shadow-md shadow-blue-100 transition-all hover:-translate-y-0.5"
            >
              Consult Free <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a 
              href="tel:+917350040406"
              className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-blue-600"
              title="Call support"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-blue-600 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 px-4 space-y-3 z-40">
          <div className="grid grid-cols-1 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.page}
                id={`mobile-nav-item-${item.page}`}
                onClick={() => handleNavClick(item.page)}
                className={`w-full text-left px-4 py-3 rounded-lg font-sans text-base font-medium transition-colors ${
                  isActive(item.page)
                    ? 'text-blue-700 bg-blue-50 font-semibold border-l-4 border-blue-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
            <a
              href="https://wa.me/917350040406?text=Hello%20Bharat%20High%20Associates,%20I%20would%20like%20to%20consult%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-center"
            >
              <MessageSquare className="w-5 h-5 fill-white" />
              WhatsApp Support
            </a>
            <button
              id="mobile-consult-btn"
              onClick={() => handleNavClick('contact')}
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-center"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
