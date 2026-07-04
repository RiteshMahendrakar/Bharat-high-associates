import React, { useState, useMemo, useEffect } from 'react';
import { services } from '../data/services';
import * as Icons from 'lucide-react';
import { CheckCircle, FileText, ArrowRight, CornerDownRight, MessageSquare, PhoneCall, AlertCircle } from 'lucide-react';

interface ServicesPageProps {
  currentRoute: { page: string; param?: string };
  setRoute: (page: string, param?: string) => void;
}

// Map string icon names to Lucide icon components dynamically
function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.FileText className={className} />;
  return <IconComponent className={className} />;
}

export default function ServicesPage({ currentRoute, setRoute }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  // Sync category state with routing triggers
  // For example, if we land on /project-reports, we filter to project-reports category!
  useEffect(() => {
    const routeCategory = currentRoute.page;
    if ([
      'project-reports',
      'financial-documentation',
      'funding-ngo',
      'registrations-compliance'
    ].includes(routeCategory)) {
      setSelectedCategory(routeCategory);
      setExpandedServiceId(null);
    } else if (currentRoute.param) {
      // If we have a direct service parameter, expand it immediately
      setExpandedServiceId(currentRoute.param);
    } else {
      setSelectedCategory('All');
      setExpandedServiceId(null);
    }
  }, [currentRoute]);

  const categories = [
    { label: 'All Services', key: 'All' },
    { label: 'Project Reports', key: 'project-reports' },
    { label: 'Financial Documentation', key: 'financial-documentation' },
    { label: 'Funding & NGO Reports', key: 'funding-ngo' },
    { label: 'Registrations & Compliance', key: 'registrations-compliance' },
  ];

  // Filter service items
  const filteredServices = useMemo(() => {
    return services.filter(item => {
      return selectedCategory === 'All' || item.category === selectedCategory;
    });
  }, [selectedCategory]);

  const handleServiceClick = (id: string) => {
    setExpandedServiceId(id);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleCloseDetail = () => {
    setExpandedServiceId(null);
  };

  const expandedService = useMemo(() => {
    if (!expandedServiceId) return null;
    return services.find(s => s.id === expandedServiceId) || null;
  }, [expandedServiceId]);

  const handleEnquiryAlert = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! A senior financial analyst has been assigned to your case and will call you back within 2 working hours.');
  };

  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Corporate Suite
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Financial Consulting & Document Services
          </h1>
          <p className="text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
            From lender-grade business proposals to ongoing tax compliance, Bharat High Associates prepares complete paperwork structured to clear credit parameters instantly.
          </p>
        </div>

        {/* Category Navigation Row */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-10 border-b border-gray-200/60 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setSelectedCategory(cat.key);
                setExpandedServiceId(null);
                setRoute(cat.key === 'All' ? 'services' : cat.key);
              }}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold font-sans transition-all duration-200 focus:outline-none ${
                selectedCategory === cat.key && !expandedServiceId
                  ? 'bg-blue-700 text-white shadow-md shadow-blue-100 font-bold'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* MAIN DISPLAY LOGIC */}
        {expandedService ? (
          /* --- DETAILED SERVICE DOSSIER VIEW --- */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            
            {/* Expanded Content Panel (Left/Center) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Main Info Card */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 sm:p-10 shadow-sm">
                
                {/* Back Link */}
                <button
                  onClick={handleCloseDetail}
                  className="mb-6 text-xs text-blue-600 font-semibold flex items-center gap-1.5 hover:underline focus:outline-none"
                >
                  <Icons.ArrowLeft className="w-3.5 h-3.5" /> Back to All Services
                </button>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                    <DynamicIcon name={expandedService.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      {expandedService.category.replace('-', ' ')}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                      {expandedService.title}
                    </h2>
                  </div>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                  {expandedService.detailedDescription}
                </p>

                {/* Key Benefits */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    Key Benefits & Advantages
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {expandedService.benefits.map((benefit, i) => (
                      <li key={i} className="flex gap-2 text-xs text-slate-600 leading-normal">
                        <span className="text-emerald-500 shrink-0 select-none">✔</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Documents Required */}
                <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-5 sm:p-6 space-y-3">
                  <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <FileText className="w-4.5 h-4.5 text-amber-700" />
                    Mandatory Documentation Checklist
                  </h4>
                  <p className="text-xs text-amber-800 font-medium">
                    To expedite filing and ensure lender compliance, keep these files ready:
                  </p>
                  <ul className="grid grid-cols-1 gap-2 pl-1">
                    {expandedService.documentsRequired.map((doc, i) => (
                      <li key={i} className="flex gap-2 text-xs text-slate-700 leading-normal">
                        <span className="text-slate-400 shrink-0 font-bold select-none">•</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* FAQs & Warning Banner */}
              <div className="bg-slate-900 text-white p-6 rounded-xl flex items-start gap-4">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h5 className="font-display text-xs font-bold text-white uppercase tracking-wider">Lender Appraisal Advisory</h5>
                  <p className="text-xs text-slate-300 leading-normal">
                    Lenders verify credit books heavily against automated tax files (GST, ITR). Mismatches will immediately block approvals. Bharat High Associates ensures consistent numbers across all financial sheets to eliminate processing risk.
                  </p>
                </div>
              </div>

            </div>

            {/* Sticky Lead Form (Right) */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm sticky top-28">
                <h3 className="font-display text-base font-bold text-slate-900 border-b border-gray-100 pb-3 mb-4">
                  Request a Custom Quote
                </h3>
                <p className="text-xs text-slate-500 mb-5 leading-normal">
                  Inquire about <strong>{expandedService.title}</strong>. An advisor will review your scope and call you back.
                </p>

                <form onSubmit={handleEnquiryAlert} className="space-y-4 font-sans text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Your Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="Enter Full Name" 
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Active Mobile Number</label>
                    <input 
                      type="tel" 
                      required 
                      placeholder="E.g. +91 7350040406" 
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">State / Location</label>
                    <input 
                      type="text" 
                      placeholder="E.g. Maharashtra" 
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold flex items-center justify-center gap-1 text-xs shadow-md shadow-blue-50 transition-colors cursor-pointer"
                  >
                    Send Request <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>

                <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/917350040406?text=Hi%20Bharat%20High%20Associates,%20I%20am%20interested%20in%20your%20service:%20${expandedService.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-center text-xs"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" /> WhatsApp Enquiry
                  </a>
                  <a
                    href="tel:+917276863245"
                    className="flex items-center justify-center gap-1.5 py-2 rounded border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-center text-xs"
                  >
                    <PhoneCall className="w-4 h-4 text-slate-500" /> Call Hotline
                  </a>
                </div>

              </div>

            </div>

          </div>
        ) : (
          /* --- ALL SERVICES GRID VIEW --- */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  
                  {/* Icon Panel */}
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                    <DynamicIcon name={service.iconName} className="w-5.5 h-5.5" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>

                </div>

                <div className="pt-4 border-t border-gray-150 mt-4 flex items-center justify-between">
                  <button
                    onClick={() => handleServiceClick(service.id)}
                    className="text-xs font-semibold text-blue-700 flex items-center gap-1 hover:underline focus:outline-none"
                  >
                    See Full Scope <CornerDownRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[9px] uppercase font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                    {service.category.replace('-', ' ')}
                  </span>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
