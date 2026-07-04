import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SEOHead from './components/SEOHead';
import BlogPage from './components/BlogPage';
import SamplesPage from './components/SamplesPage';
import ContactPage from './components/ContactPage';
import ServicesPage from './components/ServicesPage';
import LegalPages from './components/LegalPages';
import { services } from './data/services';
import { blogs } from './data/blogs';
import { 
  FileText, CheckCircle2, MessageSquare, PhoneCall, TrendingUp, ShieldCheck, 
  Users, Award, Cpu, DollarSign, Clock, HelpCircle, ArrowRight, Zap, Play, Check, X, Search,
  MapPin, Mail, Globe
} from 'lucide-react';

export default function App() {
  // Hash Routing State Management
  const [currentRoute, setCurrentRoute] = useState<{ page: string; param?: string }>({ page: 'home' });
  // Lightbox State for Image Gallery
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string; desc: string } | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      const pathParts = hash.slice(2).split('/');
      const page = pathParts[0] || 'home';
      const param = pathParts[1] || undefined;
      
      setCurrentRoute({ page, param });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    // Trigger on initial page load
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const setRoute = (page: string, param?: string) => {
    if (page === 'home') {
      window.location.hash = '#/';
    } else {
      window.location.hash = param ? `#/${page}/${param}` : `#/${page}`;
    }
  };

  // Why choose us items
  const whyChooseUs = [
    { title: 'Professional Documentation Support', desc: 'Lender-grade corporate files drafted by professional financial experts.' },
    { title: 'Customized Reports', desc: 'Tailored specifically to your business operations, civil layouts, and machinery.' },
    { title: 'Experienced Financial Experts', desc: 'Over 15+ years of background in banking credit appraisals and RBI regulations.' },
    { title: 'Affordable Pricing', desc: 'Transparent, upfront commercial packages with zero hidden consultancy costs.' },
    { title: 'Fast Delivery', desc: 'Guaranteed quick turnaround times with digital draft deliveries in 48-72 hours.' },
    { title: 'Bank-Compliant Documentation', desc: 'Strictly structured under public, private, and cooperative credit guidelines.' },
    { title: 'PAN India Service', desc: 'Serving builders, manufacturers, traders, and NGOs in all states across India.' },
    { title: 'Online & Offline Consultation', desc: 'Seamless online coordination via WhatsApp/Email alongside physical Pune offices.' },
    { title: 'Transparent Process', desc: 'Direct access to your assigned financial analyst with step-by-step drafting updates.' },
    { title: 'Dedicated Customer Support', desc: 'Comprehensive post-delivery query resolution for bank and government appraisals.' }
  ];

  // Latest 3 blogs for homepage highlights
  const recentBlogs = blogs.slice(0, 3);

  // SEO Configurations based on Active Route
  const getSEOConfig = () => {
    switch (currentRoute.page) {
      case 'about':
        return {
          title: 'About Us',
          description: 'Learn about Bharat High Associates, Pune. Experienced corporate consultancy firm preparing premium project reports, CMA data, government subsidy profiles, and business compliance files.',
          path: '/about'
        };
      case 'services':
      case 'project-reports':
      case 'financial-documentation':
      case 'funding-ngo':
      case 'registrations-compliance':
        return {
          title: 'Our Services',
          description: 'Explore our complete suite of financial services. From Bank Loan Project Reports, CMA Data sheets, KVIC PMEGP proposals to GST and MSME registrations across India.',
          path: `/services`
        };
      case 'samples':
        return {
          title: 'Sample Reports Gallery',
          description: 'Browse through 20+ professional, bank-approved sample project reports, CMA spreadsheets, and financial projections. View and save lender-ready business profiles.',
          path: '/samples'
        };
      case 'blog':
        if (currentRoute.param) {
          const activeBlogPost = blogs.find(b => b.slug === currentRoute.param);
          return {
            title: activeBlogPost ? activeBlogPost.title : 'Consultancy Blog',
            description: activeBlogPost ? activeBlogPost.metaDescription : 'In-depth financial insights.',
            path: `/blog/${currentRoute.param}`
          };
        }
        return {
          title: 'Financial Consultancy Blog',
          description: 'Read 20+ comprehensive guides detailing bank loan documentation checklist, CMA data formulas, PMEGP regulations, and GST compliance filings in India.',
          path: '/blog'
        };
      case 'contact':
        return {
          title: 'Contact Us',
          description: 'Get in touch with Bharat High Associates, Pune. Request a free callback, chat with our advisors on WhatsApp, or send an email enquiry. Operating PAN India.',
          path: '/contact'
        };
      case 'privacy':
        return {
          title: 'Privacy Policy',
          description: 'Understand how Bharat High Associates secures your personal financial statements, GST filings, and business records.',
          path: '/privacy'
        };
      case 'terms':
        return {
          title: 'Terms & Conditions',
          description: 'Review the official terms of consulting services, project reports revisions, and non-guarantee disclosures of Bharat High Associates.',
          path: '/terms'
        };
      default:
        return {
          title: 'Professional Project Reports & CMA Data Services',
          description: 'Bharat High Associates Pune prepares lender-compliant bank project reports, detailed project reports (DPR), CMA data sheets, NGO/CSR proposals, GST, and MSME registrations PAN India.',
          path: '/'
        };
    }
  };

  const seo = getSEOConfig();

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between selection:bg-blue-100 selection:text-blue-800 relative">
      
      {/* Background Watermark */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.012] z-0 flex items-center justify-center overflow-hidden">
        <img 
          src="/assets/images/logo_bharat_high_1783145041726.jpg" 
          alt="Bharat High Associates Background Watermark" 
          className="w-[50vw] max-w-[500px] aspect-square object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Dynamic SEOhead updater */}
      <SEOHead title={seo.title} description={seo.description} path={seo.path} />

      {/* Main Header Component */}
      <Header currentRoute={currentRoute} setRoute={setRoute} />

      {/* RENDER BODY CONTAINER WITH TRANSITIONS */}
      <main className="flex-grow">
        
        {/* --- 1. HOME PAGE ROUTE --- */}
        {currentRoute.page === 'home' && (
          <div className="animate-fade-in space-y-20">
            
            {/* HERO SECTION */}
            <section className="relative bg-slate-900 text-white overflow-hidden py-16 sm:py-24 lg:py-28">
              
              {/* Background Ambient Layers with Generated Professional Office Image */}
              <div className="absolute inset-0 opacity-15 mix-blend-overlay">
                <img 
                  src="/assets/images/office_workspace_1783145057032.jpg" 
                  alt="Corporate Office Background" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/35 via-slate-950 to-slate-950"></div>
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Hero Information */}
                <div className="lg:col-span-7 space-y-6 lg:pr-6">
                  
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                    ISO 9001:2015 Compliant Consultancy
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                    All Types of Business Loan Project Report
                  </h1>

                  <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed">
                    Get Accurate Project Reports, CMA Data, Bank Loan Reports, Subsidy Reports, NGO & CSR Funding Reports, Financial Projections, GST Registration, MSME Registration, ITR Filing, Shop Act Registration, and Complete Business Documentation Services Across India.
                  </p>

                  {/* Hot dialers */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm">
                    <div className="text-slate-400">
                      Serving Clients: <span className="text-blue-400 font-semibold">Across India</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-600 hidden sm:block"></div>
                    <div className="flex items-center gap-2">
                      <PhoneCall className="w-4.5 h-4.5 text-blue-400" />
                      <a href="tel:+917350040406" className="text-white hover:text-blue-300 font-semibold font-mono">7350040406</a>
                      <span className="text-slate-600">|</span>
                      <a href="tel:+918459077495" className="text-white hover:text-blue-300 font-semibold font-mono">8459077495</a>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      id="hero-free-consultation-btn"
                      onClick={() => setRoute('contact')}
                      className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-sans text-sm font-bold shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 text-center cursor-pointer"
                    >
                      Get Free Consultation
                    </button>
                    <a
                      href="https://wa.me/917350040406?text=Hello%20Bharat%20High%20Associates,%20I%20would%20like%20to%20consult%20about%20your%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 text-center"
                    >
                      <MessageSquare className="w-5 h-5 fill-white" />
                      WhatsApp Now
                    </a>
                    <a
                      href="tel:+918459077495"
                      className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-sans text-sm font-bold transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 text-center"
                    >
                      <PhoneCall className="w-4.5 h-4.5" />
                      Call Now
                    </a>
                  </div>

                </div>

                {/* Hero Decorative Side Frame */}
                <div className="lg:col-span-5 relative hidden lg:block">
                  <div className="relative mx-auto w-full max-w-sm aspect-square rounded-2xl overflow-hidden bg-slate-800 border border-slate-700/60 shadow-2xl p-6 flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>
                    <div className="flex justify-between items-start border-b border-slate-700/60 pb-4">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">CMA Appraisal Check</span>
                        <h4 className="font-display text-sm font-bold text-white mt-1">Project Delivery Performance</h4>
                      </div>
                      <div className="w-7 h-7 rounded bg-blue-600/20 text-blue-400 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Chart preview representation */}
                    <div className="space-y-3.5 my-6">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-slate-400">Projects Delivered</span>
                        <span className="text-emerald-400 font-bold">50,000+</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-1.5">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '98%' }}></div>
                      </div>
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-slate-400">Average Delivery Time</span>
                        <span className="text-blue-400 font-bold">Within 24 Hrs</span>
                      </div>
                      <div className="w-full bg-slate-700/50 rounded-full h-1.5">
                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '95%' }}></div>
                      </div>
                    </div>

                    <div className="bg-slate-900/90 rounded-lg p-3.5 border border-slate-700/60 flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <p className="text-[11px] text-slate-300 leading-normal">
                        ✔ 50,000+ Project Reports Successfully Delivered Across India with Fast, Accurate & Bank-Compliant Documentation.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* INTRODUCTORY STRIP SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-md p-6 sm:p-10 lg:p-12 space-y-6">
                
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight text-center">
                  All Types of Business Loan Project Reports
                </h2>

                <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed text-center max-w-5xl mx-auto">
                  Prepare accurate Project Reports, CMA Data, DPRs, Bank Loan Files, Subsidy Reports, NGO & CSR Funding Reports, Financial Projections, MSME/GST Registrations, and ITR Filing with experienced professionals. Every document is prepared in lender-compliant formats with practical financial analysis, ensuring faster processing, transparent pricing, and reliable support for businesses across India.
                </p>

                <div className="flex justify-center border-t border-gray-100 pt-5 text-sm">
                  <p className="text-slate-500 font-sans text-center">
                    <span className="font-bold text-slate-700">Languages:</span> English | Marathi | Hindi | Kannada | Telugu
                  </p>
                </div>

                <div className="text-center pt-3 border-t border-gray-100">
                  <p className="font-display text-sm font-semibold text-blue-700 tracking-wide uppercase">
                    We prepare all types of Project Reports and Financial Documentation for businesses across every industry in India.
                  </p>
                </div>

              </div>
            </section>

            {/* SERVICES PREVIEW GRID (ALL 24 SERVICES CARDS DISPLAY) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Our Financial Portfolio</h2>
                <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto mt-2 leading-relaxed">
                  Click on any card to access its complete dossier, benefits lists, and mandatory documents required.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setRoute('services', item.id)}
                    className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
                  >
                    <div className="space-y-3.5">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                        {item.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-50 mt-4 flex items-center justify-between text-xs font-semibold text-blue-600">
                      <span>View Requirements</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ABOUT US SECTION */}
            <section className="bg-slate-50 py-16 sm:py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* About graphic */}
                <div className="lg:col-span-5 relative hidden lg:block">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white group">
                    <div className="aspect-square relative">
                      <img 
                        src="/assets/images/office_workspace_1783145057032.jpg" 
                        alt="Bharat High Associates Office Workspace" 
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                      
                      <div className="absolute top-4 left-4">
                        <span className="inline-block px-3 py-1 bg-blue-600 text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-sm">
                          Our Active Office
                        </span>
                      </div>

                      <div className="absolute bottom-6 left-6 right-6 space-y-3 text-white">
                        <h3 className="font-display text-lg font-bold">Expert Desk Operations</h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Our dedicated workspace and financial underwriting team in action, creating compliant, credit-grade project reports for our clients.
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 p-6 bg-slate-900 text-white border-t border-slate-800">
                      <div className="border-r border-slate-800 pr-4">
                        <span className="block text-2xl font-extrabold text-blue-400">15+ Yrs</span>
                        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Financial Expertise</span>
                      </div>
                      <div className="pl-2">
                        <span className="block text-2xl font-extrabold text-blue-400">50,000+</span>
                        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Reports Cleared</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* About Content */}
                <div className="lg:col-span-7 space-y-6">
                  
                  <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
                    About Our Firm
                  </span>

                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Trusted Financial Consultants Serving Entrepreneurs Nationwide
                  </h2>

                  <p className="font-sans text-slate-700 text-sm sm:text-base leading-relaxed">
                    Bharat High Associates is a professional consultancy firm providing Project Reports, CMA Data, Bank Loan Reports, Subsidy Reports, NGO Project Reports, Funding Reports, ITR Filing, MSME Registration, GST Registration, Shop Act Registration, and complete business documentation services across India.
                  </p>

                  <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
                    We assist entrepreneurs, startups, MSMEs, manufacturers, traders, service industries, NGOs, trusts, builders, educational institutions, hospitals, transport businesses, hotels, and individuals by preparing accurate documentation required for bank loans, government schemes, registrations, compliance, and funding proposals.
                  </p>

                  <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
                    Our objective is to deliver reliable, practical, lender-compliant documentation with quick turnaround time and personalized customer support.
                  </p>

                  <button
                    id="about-learn-more-btn"
                    onClick={() => setRoute('about')}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-bold transition-colors cursor-pointer"
                  >
                    Learn More About Us <ArrowRight className="w-4 h-4" />
                  </button>

                </div>

              </div>
            </section>

            {/* WHY CHOOSE US (FEATURE CARDS WITH ICONS) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                  Our Core Standards
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Why Choose Bharat High Associates</h2>
                <p className="text-slate-500 font-sans text-sm mt-2 leading-relaxed">
                  We are driven by financial integrity, analytical accuracy, and prompt delivery, building credibility with bank appraisers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {whyChooseUs.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl border border-gray-150 p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="w-8 h-8 rounded bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4.5 h-4.5 text-blue-700" />
                      </div>
                      <h4 className="font-display text-xs sm:text-sm font-bold text-slate-900 tracking-tight leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* RECENT BLOGS HIGH-LIGHTS */}
            <section className="bg-slate-50 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Financial Guides & Advisory</h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">Stay updated with current credit underwriting norms.</p>
                  </div>
                  <button
                    id="blog-view-all-btn"
                    onClick={() => setRoute('blog')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline focus:outline-none"
                  >
                    View All 20 Guides <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recentBlogs.map((post) => (
                    <div
                      key={post.id}
                      className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm flex flex-col justify-between group"
                    >
                      <div className="relative h-44 bg-slate-100 overflow-hidden">
                        <img 
                          src={post.imageUrl} 
                          alt={post.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-3 left-3 px-2 py-0.5 bg-slate-900/80 text-white text-[9px] uppercase tracking-wider font-bold rounded">
                          {post.category}
                        </span>
                      </div>

                      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                            {post.metaDescription}
                          </p>
                        </div>
                        <button
                          onClick={() => setRoute('blog', post.slug)}
                          className="w-full text-center py-2 bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 font-semibold text-xs rounded transition-colors mt-2"
                        >
                          Read Guide
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* BRAND HEADQUARTERS & OFFICE LOCATION SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                  Our Corporate Headquarters
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Brand Identity & Office Location
                </h2>
                <p className="text-slate-500 font-sans text-sm mt-2 leading-relaxed">
                  Visit our physical office in Pune or connect with our digital advisors remotely from anywhere in India.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Brand Logo & Coordinates Info Box */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-150 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
                  
                  <div className="space-y-5">
                    {/* Official Circular Logo Display */}
                    <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                      <div className="relative shrink-0">
                        <img 
                          src="/assets/images/logo_bharat_high_1783145041726.jpg" 
                          alt="Bharat High Associates Official Logo" 
                          className="w-16 h-16 object-contain rounded-full bg-white p-1 border border-slate-200 shadow-md"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-0 right-0 w-4.5 h-4.5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] text-white font-bold" title="Verified Active">
                          ✓
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">Official Brand Identity</span>
                        <h3 className="font-display text-xl font-black text-slate-900 leading-tight">
                          Bharat High Associates
                        </h3>
                        <p className="text-slate-500 font-sans text-xs mt-0.5">
                          Professional Credit & Subsidy Advisors
                        </p>
                      </div>
                    </div>

                    {/* Coordinates & Location Info */}
                    <div className="space-y-4 text-xs sm:text-sm font-sans text-slate-700">
                      
                      <div className="flex gap-3">
                        <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Office Address</span>
                          <p className="text-slate-800 font-medium leading-normal mt-0.5">
                            Flat No. 105, Rajveer Heights,<br />
                            Near JSPM College Gate No. 1,<br />
                            Mokarwadi, Narhe, Pune,<br />
                            Maharashtra – 411046
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Globe className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">National Reach</span>
                          <p className="text-slate-800 font-medium mt-0.5">
                            PAN India Remote & Online Document Deliveries
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <PhoneCall className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Direct Enquiries</span>
                          <div className="space-y-0.5 font-medium mt-0.5 text-slate-800 font-mono text-xs sm:text-sm">
                            <a href="tel:+917350040406" className="hover:text-blue-600 block">7350040406 (General Support)</a>
                            <a href="tel:+918459077495" className="hover:text-blue-600 block">8459077495 (Financial Analyst Desk)</a>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</span>
                          <a href="mailto:bharathighassociates@gmail.com" className="text-blue-600 font-medium hover:underline block mt-0.5">
                            bharathighassociates@gmail.com
                          </a>
                        </div>
                      </div>

                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex gap-3">
                    <button
                      onClick={() => setRoute('contact')}
                      className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold transition-all hover:-translate-y-0.5 shadow-sm text-center cursor-pointer"
                    >
                      Book Free Consultation
                    </button>
                    <a
                      href="https://wa.me/917350040406?text=Hello%20Bharat%20High%20Associates,%20I%20would%20like%20to%20consult%20about%20your%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold transition-all hover:-translate-y-0.5 flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" /> WhatsApp
                    </a>
                  </div>

                </div>

                {/* Google Map Iframe Container */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-150 p-4 shadow-sm flex flex-col justify-between min-h-[350px] lg:min-h-auto">
                  <div className="flex items-center justify-between mb-3 px-2 border-b border-gray-50 pb-2">
                    <h4 className="font-display text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                      Interactive Pune Headquarters Map
                    </h4>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider font-sans">
                      Verified Location
                    </span>
                  </div>
                  <div className="flex-1 rounded-xl overflow-hidden border border-gray-100">
                    <iframe 
                      src="https://maps.google.com/maps?q=Bharat+High+Associates+Rajveer+Heights+Narhe+Pune+Maharashtra&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0, minHeight: '300px' }} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Bharat High Associates Headquarters Pune"
                    />
                  </div>
                </div>

              </div>
            </section>

            {/* CALL TO ACTION FRAME */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
              <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-blue-950 rounded-2xl p-8 sm:p-12 lg:p-16 text-white text-center relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
                  
                  <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold uppercase tracking-wider rounded-full">
                    Instant Response Guarantee
                  </span>

                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                    Let Us Build Your Complete Credit Appraisal Files Today
                  </h2>

                  <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed">
                    Avoid critical accounting mismatches that trigger immediate bank loan rejections. Secure flawless project reports, ratio analysis, and credit monitoring data from specialized experts.
                  </p>

                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                    <button
                      id="cta-free-consultation-btn"
                      onClick={() => setRoute('contact')}
                      className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-sans text-sm font-bold shadow-md shadow-blue-500/20 transition-colors cursor-pointer"
                    >
                      Request Call Back
                    </button>
                    <a
                      href="https://wa.me/917350040406?text=Hello%20Bharat%20High%20Associates,%20I%20would%20like%20to%20consult%20about%20your%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-sm font-bold shadow-md shadow-emerald-500/20 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-5 h-5 fill-white" /> WhatsApp Now
                    </a>
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

        {/* --- 2. ABOUT US ROUTE --- */}
        {currentRoute.page === 'about' && (
          <div className="animate-fade-in max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
            
            <nav className="text-sm font-sans mb-4 text-slate-500 flex items-center gap-1">
              <button onClick={() => setRoute('home')} className="hover:text-blue-600">Home</button>
              <span>/</span>
              <span className="text-slate-800 font-medium">About Us</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Text Profile */}
              <div className="lg:col-span-7 bg-white rounded-xl border border-gray-150 p-6 sm:p-8 shadow-sm space-y-6">
                <div className="border-b border-gray-150 pb-5">
                  <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                    Professional Firm Profile
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Bharat High Associates
                  </h1>
                  <p className="text-slate-500 font-sans text-xs sm:text-sm mt-1 leading-normal">
                    Expert financial advisors formulating high-quality project profiles, balance sheet audit projections, and registrations across India.
                  </p>
                </div>

                <div className="space-y-4 text-slate-700 font-sans text-sm leading-relaxed">
                  <p>
                    <strong>Bharat High Associates</strong> is a premier corporate and retail credit advisory firm specialized in preparing lender-compliant Project Reports, CMA Data worksheets, Detailed Project Reports (DPRs), and financial projections. With a track record of serving clients PAN India, we operate with highest standards of analytical precision and compliance.
                  </p>
                  <p>
                    Our core competence lies in bridging the gap between business entrepreneurs and banking appraisers. We assist manufacturers, traders, tech startups, service units, builders, doctors, and NGOs in structuring credit proposals that withstand strict banking credit underwritings and credit committee examinations.
                  </p>
                  <p>
                    Whether applying for standard working capital loans, KVIC government subsidy projects like PMEGP/CMEGP, or seeking venture-backed/CSR funding, our team delivers meticulous, credit-grade documentation to accelerate your sanctioning process.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                  <div className="bg-slate-50 p-3.5 rounded-xl text-center">
                    <span className="block text-lg font-bold text-blue-700">Lender-Grade</span>
                    <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Formats & Files</p>
                  </div>
                  <div className="bg-slate-50 p-3.5 rounded-xl text-center">
                    <span className="block text-lg font-bold text-blue-700">PAN India</span>
                    <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Digital advisory</p>
                  </div>
                  <div className="bg-slate-50 p-3.5 rounded-xl text-center">
                    <span className="block text-lg font-bold text-blue-700">Fast Turnaround</span>
                    <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Within 24-48 Hrs</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Key Sectors & Alliances */}
              <div className="lg:col-span-5 bg-white rounded-xl border border-gray-150 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                <div className="space-y-5">
                  <h3 className="font-display text-base font-bold text-slate-900 border-b border-gray-100 pb-3">
                    Assisting Every Industrial Domain
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Our credit appraisal files are tailored to satisfy specific sector-wise underwriting criteria mandated by PSU Banks, Private Lenders, and NBFCs.
                  </p>
                  
                  <ul className="space-y-3 text-xs text-slate-700 font-sans">
                    {[
                      { s: "Manufacturing Plants & Heavy Mills", d: "Cement, steel, auto parts, textile, food processing units." },
                      { s: "Wholesale Traders & Distribution Hubs", d: "FMCG dealers, logistics, supply chain warehouses." },
                      { s: "Healthcare Providers & Multi-Specialties", d: "Doctor clinic expansions, medical apparatus procurement." },
                      { s: "NGOs, Educational Trusts & Societies", d: "CSR funding applications, capital budget projections." },
                      { s: "Real Estate Developers & Builders", d: "RERA feasibility files, civil construction cash-flows." },
                      { s: "IT Startups & SaaS Enterprises", d: "Venture-grade pitch profiles & dynamic financial forecasting." }
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                        <div>
                          <span className="font-bold text-slate-900 block">{item.s}</span>
                          <span className="text-slate-500 text-[11px] leading-tight block">{item.d}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 mt-6 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">Guaranteed Compliance</h5>
                    <p className="text-[10px] text-slate-500">Formulated strictly in compliance with prevailing RBI circulars & bank parameters.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* OUR TEAM / LEADERSHIP SECTION */}
            <div className="bg-white rounded-xl border border-gray-150 p-6 sm:p-10 shadow-sm space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  Our Team
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Behind Our Company
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                  Our executive team consists of dedicated, experienced financial specialists guiding business entrepreneurs and startups towards success.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto pt-4">
                
                {/* Shweta Shendge */}
                <div className="bg-slate-50 rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                    <img 
                      src="/assets/images/shweta_real.jpg" 
                      alt="Shweta Shendge - CEO and Co-Founder" 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = "/assets/images/shweta_shendge_real_1783147866176.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent"></div>
                  </div>
                  <div className="p-6 text-center space-y-1">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Shweta Shendge
                    </h3>
                    <p className="text-blue-700 font-sans text-xs font-semibold tracking-wider uppercase">
                      CEO and Co-Founder
                    </p>
                    <p className="text-slate-500 font-sans text-xs pt-1.5 leading-relaxed">
                      Overseeing firm strategy, lender alliances, and compliance standards for high-value corporate project files.
                    </p>
                  </div>
                </div>

                {/* Sunny Mohite */}
                <div className="bg-slate-50 rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                    <img 
                      src="/assets/images/sunny_real.jpg" 
                      alt="Sunny Mohite - BDM" 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = "/assets/images/sunny_mohite_real_1783147882638.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent"></div>
                  </div>
                  <div className="p-6 text-center space-y-1">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Sunny Mohite
                    </h3>
                    <p className="text-blue-700 font-sans text-xs font-semibold tracking-wider uppercase">
                      BDM
                    </p>
                    <p className="text-slate-500 font-sans text-xs pt-1.5 leading-relaxed">
                      Leading business development, client engagement, and strategic planning across major industrial hubs.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* NEW SECTION: OUR REAL-WORLD MEDIA GALLERY */}
            <div className="bg-white rounded-xl border border-gray-150 p-6 sm:p-10 shadow-sm space-y-8">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider rounded-full">
                  Real-World Media & Portfolio
                </span>
                <h2 className="font-display text-2xl font-extrabold text-slate-900 tracking-tight">
                  Our Presence, Partners & Advisory Schemes
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
                  Study our actual office workplace operations, our extensive corporate clients ecosystem, and our specialized loan subsidy program list. Click on any media block to zoom in.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
                
                {/* Office Workspace Image Block */}
                <div 
                  onClick={() => setActiveImage({
                    src: "/assets/images/office_workspace_1783145057032.jpg",
                    alt: "Our Working Office Workspace & Operating Team",
                    desc: "This authentic image showcases the interior of our primary office workstation and advisory desks in Pune, India. Here, our dedicated analysts, credit underwriter specialists, and compliance team formulate and audit custom bank loan files, project reports, and financial projections in real-time."
                  })}
                  className="group bg-slate-50 rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    <img 
                      src="/assets/images/office_workspace_1783145057032.jpg" 
                      alt="Our Working Office Workspace & Operating Team" 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/30 transition-colors flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-100 duration-300">
                        <Search className="w-4.5 h-4.5 text-blue-600" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">Office Headquarters</span>
                    <h4 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-tight">
                      Active Workplace & Analysts Team
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      Our main office operations located in Pune, where credit experts draft highly technical and bank-compliant feasibility studies.
                    </p>
                  </div>
                </div>

                {/* Clients Infographic Block */}
                <div 
                  onClick={() => setActiveImage({
                    src: "/assets/images/clients_infographic_1783145486039.jpg",
                    alt: "Our Extensive Corporate Client & Advisor Network Diagram",
                    desc: "An official overview chart mapping our extensive and diverse client ecosystem across India. We regularly partner with chartered accountants (CAs), company secretaries (CSs), bank credit appraisers, MSMEs, district industries centres (DIC), and non-governmental organisations (NGOs) to create bank-compliant documentation."
                  })}
                  className="group bg-slate-50 rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    <img 
                      src="/assets/images/clients_infographic_1783145486039.jpg" 
                      alt="Our Diverse Client Ecosystem Diagram" 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/30 transition-colors flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-100 duration-300">
                        <Search className="w-4.5 h-4.5 text-blue-600" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">Alliances Ecosystem</span>
                    <h4 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-tight">
                      Our Broad Client & Advisor Network
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      A visual guide displaying the range of professionals—including CAs, CSs, and Bankers—who trust and recommend our underwriting.
                    </p>
                  </div>
                </div>

                {/* Bank Loan Schemes Flyer Block */}
                <div 
                  onClick={() => setActiveImage({
                    src: "/assets/images/bank_loan_flyer_1783145512962.jpg",
                    alt: "Eligible Government Subsidy & Bank Loan Schemes Portfolio",
                    desc: "Our premier service handbook highlighting major national government business loan and subsidy schemes. We specialize in drafting fully-compliant DPRs and CMA reports for PMEGP, CMEGP, MUDRA loans, Startup India programs, Stand-up India initiatives, CGTMSE credit guarantees, and MSME registrations."
                  })}
                  className="group bg-slate-50 rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
                    <img 
                      src="/assets/images/bank_loan_flyer_1783145512962.jpg" 
                      alt="Detailed Bank Loan Project Schemes Flyer" 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/30 transition-colors flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-100 duration-300">
                        <Search className="w-4.5 h-4.5 text-blue-600" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">Eligible Schemes Catalog</span>
                    <h4 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-tight">
                      Detailed Loan & Subsidy Schemes List
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      Our official informational flyer representing eligible financial schemes including CMEGP, PMEGP, Mudra Loans, and CGTMSE options.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* --- 3. SERVICES MATRICES ROUTES --- */}
        {(['services', 'project-reports', 'financial-documentation', 'funding-ngo', 'registrations-compliance'].includes(currentRoute.page)) && (
          <ServicesPage currentRoute={currentRoute} setRoute={setRoute} />
        )}

        {/* --- 4. SAMPLE REPORTS ROUTE --- */}
        {currentRoute.page === 'samples' && (
          <SamplesPage setRoute={setRoute} />
        )}

        {/* --- 5. BLOG SECTION --- */}
        {currentRoute.page === 'blog' && (
          <BlogPage currentRoute={currentRoute} setRoute={setRoute} />
        )}

        {/* --- 6. CONTACT SECTION --- */}
        {currentRoute.page === 'contact' && (
          <ContactPage />
        )}

        {/* --- 7. LEGAL PAGES --- */}
        {currentRoute.page === 'privacy' && (
          <LegalPages page="privacy" />
        )}
        {currentRoute.page === 'terms' && (
          <LegalPages page="terms" />
        )}

      </main>

      {/* FOOTER WRAPPER */}
      <Footer setRoute={setRoute} />

      {/* FLOATING MOBILE ACTION BAR FOR CALL/WHATSAPP */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50 flex flex-col gap-2.5">
        <a
          href="https://wa.me/917350040406?text=Hello%20Bharat%20High%20Associates,%20I%20would%20like%20to%20consult%20about%20your%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:-translate-y-0.5 transition-all focus:outline-none"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
        </a>
        <a
          href="tel:+917276863245"
          className="w-12 h-12 rounded-full bg-blue-700 hover:bg-blue-800 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all focus:outline-none"
          title="Call BHA"
        >
          <PhoneCall className="w-5 h-5" />
        </a>
      </div>

      {/* INTERACTIVE MEDIA LIGHTBOX MODAL */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md animate-fade-in">
          
          {/* Backdrop Close Handler */}
          <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveImage(null)}></div>

          <div className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-gray-100 max-h-[90vh] md:max-h-[85vh] z-10 animate-scale-up">
            
            {/* Close button for Mobile (overlay) */}
            <button 
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-20 md:hidden bg-white/90 text-slate-900 rounded-full p-2 shadow-md hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left side: Image presentation */}
            <div className="flex-1 bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden select-none">
              <img 
                src={activeImage.src} 
                alt={activeImage.alt} 
                className="max-w-full max-h-[40vh] md:max-h-[75vh] object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right side: Informative Dossier card */}
            <div className="w-full md:w-80 bg-white p-6 sm:p-8 flex flex-col justify-between shrink-0 border-t md:border-t-0 md:border-l border-gray-100 overflow-y-auto">
              <div className="space-y-4">
                
                {/* Desktop Close button */}
                <div className="hidden md:flex justify-end">
                  <button 
                    onClick={() => setActiveImage(null)}
                    className="bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-full p-1.5 transition-colors"
                    title="Close Overlay"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider rounded">
                    Media Dossier
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-slate-900 leading-tight">
                    {activeImage.alt}
                  </h3>
                </div>

                <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeImage.desc}
                </p>

              </div>

              <div className="pt-6 border-t border-gray-100 mt-6 space-y-2">
                <p className="text-[10px] font-sans text-slate-400 text-center">
                  Need documentation under this scope?
                </p>
                <button
                  onClick={() => {
                    setActiveImage(null);
                    setRoute('contact');
                  }}
                  className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold transition-colors shadow-sm text-center cursor-pointer"
                >
                  Consult Our Team
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
