import React, { useState, useMemo } from 'react';
import { blogs } from '../data/blogs';
import { Search, Calendar, Clock, BookOpen, ArrowRight, User, Hash, CornerDownRight, MessageSquare, PhoneCall } from 'lucide-react';

interface BlogPageProps {
  currentRoute: { page: string; param?: string };
  setRoute: (page: string, param?: string) => void;
}

export default function BlogPage({ currentRoute, setRoute }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Parse if we are on a specific blog post detail view
  const currentBlogSlug = currentRoute.param;
  const activePost = useMemo(() => {
    if (!currentBlogSlug) return null;
    return blogs.find(b => b.slug === currentBlogSlug) || null;
  }, [currentBlogSlug]);

  // Categories extraction
  const categories = useMemo(() => {
    const list = new Set(blogs.map(b => b.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filtered blogs for list view
  const filteredBlogs = useMemo(() => {
    return blogs.filter(post => {
      const matchesSearch = 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        post.metaDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const handleBlogClick = (slug: string) => {
    setRoute('blog', slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRelatedClick = (slug: string) => {
    setRoute('blog', slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! A Bharat High Associates corporate executive will contact you shortly to assist with your documentation.');
  };

  // --- RENDERING DETAIL READ VIEW ---
  if (activePost) {
    const relatedPosts = blogs.filter(b => activePost.relatedSlugs.includes(b.slug));

    return (
      <div className="bg-slate-50 py-10 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <nav className="text-sm font-sans mb-6 text-slate-500 flex items-center gap-1.5">
            <button onClick={() => setRoute('home')} className="hover:text-blue-600 transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => setRoute('blog')} className="hover:text-blue-600 transition-colors">Blog</button>
            <span>/</span>
            <span className="text-slate-800 font-medium truncate max-w-xs sm:max-w-md">{activePost.title}</span>
          </nav>

          {/* Hero Content Grid */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider rounded-full mb-4 w-fit">
                  {activePost.category}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-4">
                  {activePost.title}
                </h1>
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  {activePost.metaDescription}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-t border-gray-100 pt-5">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-slate-400" />
                    <span>By Senior Advisor, BHA</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>{activePost.publishedDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{activePost.readTime}</span>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[250px] lg:min-h-full bg-slate-100">
                <img 
                  src={activePost.imageUrl} 
                  alt={activePost.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Core Layout: Sidebar and Main Text Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Table of Contents / Sticky Sidebar (Left) */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sticky top-28">
                <h3 className="font-display text-base font-bold text-slate-900 border-b border-gray-100 pb-3 mb-4 flex items-center gap-2">
                  <BookOpen className="w-4.5 h-4.5 text-blue-600" />
                  Table of Contents
                </h3>
                <nav className="space-y-1">
                  {activePost.tableOfContents.map((toc) => (
                    <a
                      key={toc.id}
                      href={`#${toc.id}`}
                      className="group flex items-start gap-1.5 px-2.5 py-2 rounded-md hover:bg-slate-50 text-slate-600 hover:text-blue-700 transition-colors text-sm font-sans"
                    >
                      <Hash className="w-3.5 h-3.5 text-slate-400 mt-0.5 group-hover:text-blue-500 shrink-0" />
                      <span>{toc.text}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <h4 className="font-display text-sm font-bold text-slate-900 mb-3">Consult with the Experts</h4>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                    Have questions regarding your specific reports? Get absolute advice instantly from experienced advisors.
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <a
                      href="https://wa.me/917350040406?text=Hi%20Bharat%20High%20Associates,%20I%20just%20read%20your%20article%20on%20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold text-center transition-colors shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" /> WhatsApp
                    </a>
                    <a
                      href="tel:+917276863245"
                      className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold text-center transition-colors"
                    >
                      <PhoneCall className="w-4 h-4 text-slate-500" /> Call Now
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Reading Content Pane (Right) */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Blog body markdown render container */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-10">
                <article 
                  className="font-sans text-slate-700 text-base leading-relaxed space-y-5 prose prose-slate max-w-none"
                  dangerouslySetInnerHTML={{ __html: activePost.content }}
                />
              </div>

              {/* Instant Call To Action Form */}
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-xl p-6 sm:p-10 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="relative z-10">
                  <h3 className="font-display text-xl sm:text-2xl font-bold mb-3">
                    Need a Custom Project Report or CMA Data File?
                  </h3>
                  <p className="text-slate-300 text-sm mb-6 max-w-2xl leading-relaxed">
                    Our financial experts create tailored, bank-compliant documentation tailored for your industry. Request a quick callback for free audit guidance.
                  </p>
                  
                  <form onSubmit={handleInquirySubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      required 
                      className="px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      required 
                      className="px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                    <button 
                      type="submit"
                      className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-1.5 shadow-md shadow-blue-950 transition-colors cursor-pointer"
                    >
                      Get Started <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>

              {/* Related Blogs Section */}
              {relatedPosts.length > 0 && (
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <CornerDownRight className="w-4.5 h-4.5 text-blue-600" />
                    Related Articles
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedPosts.map((rPost) => (
                      <button
                        key={rPost.id}
                        onClick={() => handleRelatedClick(rPost.slug)}
                        className="text-left bg-white p-5 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-200 group focus:outline-none"
                      >
                        <span className="text-xs text-blue-600 font-semibold uppercase tracking-wider block mb-1">
                          {rPost.category}
                        </span>
                        <h4 className="font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2 mb-2">
                          {rPost.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                          {rPost.metaDescription}
                        </p>
                        <span className="text-xs font-semibold text-slate-800 flex items-center gap-1 group-hover:text-blue-600 transition-colors">
                          Read Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </div>
    );
  }

  // --- RENDERING LIST VIEW ---
  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title and Search Pane */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Financial & Compliance Insights
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Consultancy Blog & Resource Center
          </h1>
          <p className="text-slate-600 font-sans text-base leading-relaxed mb-6">
            Get professional guides on how to formulate secure bank project reports, understand CMA data formatting, unlock central subsidy packages, and handle corporate regulatory filings.
          </p>

          {/* Search Inputs */}
          <div className="relative max-w-lg mx-auto shadow-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search guides, regulations, checklist items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800 text-sm font-sans"
            />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold font-sans transition-all duration-200 focus:outline-none ${
                activeCategory === cat
                  ? 'bg-blue-700 text-white shadow-md shadow-blue-100'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Post Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((post) => (
              <article 
                key={post.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-all duration-200 group"
              >
                {/* Feature Image Frame */}
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider rounded">
                    {post.category}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.publishedDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 line-clamp-2 group-hover:text-blue-700 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      {post.metaDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-50 mt-4">
                    <button
                      onClick={() => handleBlogClick(post.slug)}
                      className="w-full text-center py-2 px-4 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 font-sans text-xs font-semibold transition-colors flex items-center justify-center gap-1 focus:outline-none"
                    >
                      Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100 max-w-lg mx-auto">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1">No guides found</h3>
            <p className="text-slate-500 text-xs max-w-xs mx-auto mb-4 leading-normal">
              We couldn\'t find any articles matching your search. Try checking spelling or selecting another category.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors focus:outline-none"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
