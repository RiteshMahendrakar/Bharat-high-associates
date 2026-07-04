import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, Globe, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Bank Loan Project Report',
    state: 'Maharashtra',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicesList = [
    'Bank Loan Project Report',
    'Detailed Project Report (DPR)',
    'CMA Data Compilation',
    'PMEGP / KVIC Subsidy Report',
    'Mudra Loan Documentation',
    'CGTMSE Guarantee Report',
    'GST / MSME Registration',
    'NGO / CSR Funding Proposal',
    'ITR Filing & Compliance Support'
  ];

  const statesOfIndia = [
    'Maharashtra', 'Karnataka', 'Gujarat', 'Delhi NCR', 'Madhya Pradesh',
    'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'Uttar Pradesh', 'Rajasthan',
    'Punjab', 'West Bengal', 'Kerala', 'Goa', 'Other States'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      // Auto reset success message after some seconds
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Bank Loan Project Report',
        state: 'Maharashtra',
        message: ''
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            National Service Coverage
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Connect With Financial Advisors
          </h1>
          <p className="text-slate-600 font-sans text-base leading-relaxed">
            Whether you need a project report in Pune, CMA data in Chennai, or subsidy profiles in Delhi—our digital coordination allows 100% remote delivery with zero physical delays.
          </p>
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left panel: Coordinates & Contacts */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Cards Info */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-6">
              
              <h3 className="font-display text-lg font-bold text-slate-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                <img 
                  src="/assets/images/logo_bharat_high_1783145041726.jpg" 
                  alt="Bharat High Associates Logo" 
                  className="w-7 h-7 object-contain rounded bg-white p-0.5 border border-slate-100"
                  referrerPolicy="no-referrer"
                />
                Bharat High Associates
              </h3>

              <div className="space-y-4">
                
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase font-bold text-slate-400 tracking-wider">Registered Address</span>
                    <p className="text-sm text-slate-700 leading-normal mt-0.5">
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
                    <span className="block text-xs uppercase font-bold text-slate-400 tracking-wider">Service Coverage</span>
                    <p className="text-sm text-slate-700 leading-normal mt-0.5">
                      All Cities Across India (Remote & Online Consultation Support)
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase font-bold text-slate-400 tracking-wider">Call Hotline</span>
                    <div className="text-sm text-slate-700 font-medium space-y-0.5 mt-0.5">
                      <a href="tel:+917350040406" className="hover:text-blue-600 block">7350040406 (General Enquiry)</a>
                      <a href="tel:+918459077495" className="hover:text-blue-600 block">8459077495 (Technical Desk)</a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase font-bold text-slate-400 tracking-wider">Email Support</span>
                    <a href="mailto:bharathighassociates@gmail.com" className="text-sm text-blue-600 font-medium hover:underline block mt-0.5">
                      bharathighassociates@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase font-bold text-slate-400 tracking-wider">Office Hours</span>
                    <p className="text-sm text-slate-700 leading-normal mt-0.5">
                      Monday to Saturday: 10:00 AM – 8:00 PM (Sunday Closed)
                    </p>
                  </div>
                </div>

              </div>

              {/* Direct links panel */}
              <div className="pt-6 border-t border-gray-100 flex flex-col gap-2">
                <a
                  href="https://wa.me/917350040406?text=Hello%20Bharat%20High%20Associates,%20I%20would%20like%20to%20consult%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-white" /> Live WhatsApp Chat
                </a>
              </div>

            </div>

          </div>

          {/* Right panel: Contact / Enquiry Form */}
          <div className="lg:col-span-7">
            
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8">
              
              <h3 className="font-display text-lg font-bold text-slate-900 border-b border-gray-100 pb-3 mb-6">
                Online Callback Request Form
              </h3>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-4 animate-fade-in">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-slate-900">Enquiry Submitted Successfully!</h4>
                    <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto leading-normal">
                      We have received your details. A senior financial document analyst from Bharat High Associates will call you within 2 working hours.
                    </p>
                  </div>
                  <div className="text-xs text-slate-400 bg-emerald-100/30 p-2.5 rounded">
                    Response Ticket ID: BHA-2026-{Math.floor(Math.random() * 90000) + 10000}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="E.g. +91 7350040406"
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Address (Optional)</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Your State / Location</label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm text-slate-800 bg-white"
                      >
                        {statesOfIndia.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Required Service *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm text-slate-800 bg-white"
                    >
                      {servicesList.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Brief Project Context (Optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="E.g. I need a manufacturing project report for a paper bag plant with a bank loan requirement of ₹15 Lakhs..."
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm text-slate-800"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 px-4 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-1.5 shadow-md shadow-blue-100 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      Send Callback Request <Send className="w-4 h-4" />
                    </button>
                  </div>

                </form>
              )}

            </div>

          </div>

        </div>

        {/* Map block with Pune coordinates */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 overflow-hidden">
          <h4 className="font-display text-sm font-bold text-slate-900 mb-3 px-2 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            Our Pune Office Location
          </h4>
          <div className="h-96 w-full rounded-lg overflow-hidden">
            <iframe 
              src="https://maps.google.com/maps?q=Bharat+High+Associates+Rajveer+Heights+Narhe+Pune+Maharashtra&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Bharat High Associates Location Pune"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
