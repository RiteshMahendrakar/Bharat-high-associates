import { useState, useMemo } from 'react';
import { sampleReports } from '../data/samples';
import { FileText, Eye, Download, Search, X, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface SamplesPageProps {
  setRoute: (page: string, param?: string) => void;
}

export default function SamplesPage({ setRoute }: SamplesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeReportForPreview, setActiveReportForPreview] = useState<typeof sampleReports[0] | null>(null);
  const [downloadingReportId, setDownloadingReportId] = useState<string | null>(null);
  const [downloadSuccessReportId, setDownloadSuccessReportId] = useState<string | null>(null);

  // Extract categories dynamically
  const categories = useMemo(() => {
    const list = new Set(sampleReports.map(r => r.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filter reports
  const filteredReports = useMemo(() => {
    return sampleReports.filter(report => {
      const matchesSearch = 
        report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        report.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || report.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleDownload = (report: typeof sampleReports[0]) => {
    setDownloadingReportId(report.id);
    setDownloadSuccessReportId(null);
    
    // Simulate high-fidelity loading bar for downloading a secure PDF
    setTimeout(() => {
      setDownloadingReportId(null);
      setDownloadSuccessReportId(report.id);
      
      // Generate a clean mock text/CSV download for maximum functional authenticity
      const csvContent = "data:text/csv;charset=utf-8," 
        + "Bharat High Associates - Sample Report\n"
        + `Title,${report.title}\n`
        + `Category,${report.category}\n`
        + `Page Count,${report.pagesCount}\n`
        + `Format,${report.format}\n`
        + `Compliance,${report.compliance}\n\n`
        + (report.previewData 
            ? report.previewData.headers.join(",") + "\n" + report.previewData.rows.map(r => r.join(",")).join("\n")
            : "No tabular data previewed.");
            
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `${report.id}-sample-bha.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Auto clear the green checkmark
      setTimeout(() => {
        setDownloadSuccessReportId(null);
      }, 4000);

    }, 1500);
  };

  return (
    <div className="bg-slate-50 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Proof of Excellence
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            Lender-Compliant Sample Reports
          </h1>
          <p className="text-slate-600 font-sans text-base leading-relaxed mb-6">
            Explore our curated gallery of project report layouts, CMA spreadsheets, and financial projection blueprints. All samples display true banking formatting standards required by public and private lenders.
          </p>

          {/* Search Inputs */}
          <div className="relative max-w-lg mx-auto shadow-sm mb-8">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search reports by industry (e.g. solar, hospital, dairy)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-800 text-sm font-sans"
            />
          </div>

          {/* Quick Info Box */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3 text-left max-w-2xl mx-auto">
            <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-800 leading-normal">
              <strong>Security Compliance Note:</strong> The numbers and client names displayed below have been fully anonymized and generalized to protect commercial confidentiality while preserving absolute formatting realism.
            </p>
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold font-sans transition-all duration-200 focus:outline-none ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white shadow-md shadow-blue-100'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Section */}
        {filteredReports.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <div 
                key={report.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                
                {/* Visual Thumbnail */}
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img 
                    src={report.imageUrl} 
                    alt={report.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent"></div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-bold uppercase tracking-wider rounded shadow-sm">
                    {report.category}
                  </span>
                  <div className="absolute bottom-3 left-3 text-white">
                    <span className="block text-xs font-sans font-medium text-slate-200">{report.format}</span>
                    <span className="block text-[11px] text-blue-300 font-semibold">{report.compliance}</span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-sans">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{report.pagesCount} Pages Professional Blueprint</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {report.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      {report.description}
                    </p>
                  </div>

                  {/* Actions Frame */}
                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gray-100 mt-4">
                    <button
                      onClick={() => setActiveReportForPreview(report)}
                      className="flex items-center justify-center gap-1.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-sans text-xs font-semibold transition-colors focus:outline-none"
                    >
                      <Eye className="w-4 h-4 text-slate-500" /> View Sample
                    </button>
                    
                    <button
                      onClick={() => handleDownload(report)}
                      disabled={downloadingReportId === report.id}
                      className={`flex items-center justify-center gap-1.5 py-2 rounded-lg font-sans text-xs font-semibold transition-colors focus:outline-none ${
                        downloadSuccessReportId === report.id
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : downloadingReportId === report.id
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                            : 'bg-blue-700 hover:bg-blue-800 text-white shadow-sm shadow-blue-50'
                      }`}
                    >
                      {downloadSuccessReportId === report.id ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Saved!
                        </>
                      ) : downloadingReportId === report.id ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" /> Save Report
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100 max-w-lg mx-auto">
            <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1">No templates found</h3>
            <p className="text-slate-500 text-xs max-w-xs mx-auto mb-4 leading-normal">
              We couldn\'t find any report layouts matching your query. Try searching for "NGO", "CMA", or "solar".
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors focus:outline-none"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* High-Fidelity Spreadsheet Preview Modal Overlay */}
      {activeReportForPreview && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-100">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white tracking-tight">
                    {activeReportForPreview.title} - Appraisal Preview
                  </h3>
                  <span className="block text-[10px] text-blue-300 uppercase tracking-wider font-semibold">
                    {activeReportForPreview.compliance} • {activeReportForPreview.pagesCount} Pages File
                  </span>
                </div>
              </div>
              <button
                onClick={() => setActiveReportForPreview(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white focus:outline-none transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body / Tabular Spreadsheet display */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-gray-200/50">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Lender Compliance</span>
                  <span className="text-sm font-semibold text-slate-800">{activeReportForPreview.compliance}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Report Page Volume</span>
                  <span className="text-sm font-semibold text-slate-800">{activeReportForPreview.pagesCount} Detailed Sheets</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Export Format Support</span>
                  <span className="text-sm font-semibold text-blue-600 font-mono">Adobe PDF / Microsoft Excel</span>
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-900 mb-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-3.5 bg-blue-700 rounded-full"></span>
                  Financial Modeling Preview (Anonymized Ratios)
                </h4>
                
                {activeReportForPreview.previewData ? (
                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="min-w-full border-collapse divide-y divide-gray-200 font-mono text-xs">
                      <thead className="bg-slate-50">
                        <tr>
                          {activeReportForPreview.previewData.headers.map((h, i) => (
                            <th 
                              key={i} 
                              className={`p-3 text-slate-700 font-semibold uppercase text-left ${i === 0 ? 'min-w-[200px]' : ''}`}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {activeReportForPreview.previewData.rows.map((row, rIdx) => (
                          <tr 
                            key={rIdx} 
                            className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}
                          >
                            {row.map((val, cIdx) => (
                              <td 
                                key={cIdx} 
                                className={`p-3 text-slate-700 ${cIdx === 0 ? 'font-sans font-medium text-slate-900' : ''}`}
                              >
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No structured spreadsheet preview loaded for this report type.</p>
                )}
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <h5 className="font-display text-xs font-bold text-slate-900 mb-1">About BHA Documentation</h5>
                <p className="text-xs text-slate-500 leading-normal">
                  Our professional service goes far beyond simple templates. We gather structural site-specific quotes, verify local power/water tariffs, audit historic CIBIL books, and dynamically balance CMA formulas so your loan manager can immediately write off credit scores without manual appraisals.
                </p>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
              <span className="text-xs text-slate-500 font-sans">
                Need a tailored document? Let us build a clean file for your project.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveReportForPreview(null)}
                  className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-sans text-xs font-semibold transition-colors focus:outline-none"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    const report = activeReportForPreview;
                    setActiveReportForPreview(null);
                    handleDownload(report);
                  }}
                  className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-sans text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5 focus:outline-none"
                >
                  <Download className="w-4 h-4" /> Save Sample (CSV)
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
