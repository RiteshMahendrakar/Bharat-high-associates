import { Shield, Lock, FileCheck, Scale } from 'lucide-react';

interface LegalPagesProps {
  page: 'privacy' | 'terms';
}

export default function LegalPages({ page }: LegalPagesProps) {
  if (page === 'privacy') {
    return (
      <div className="bg-slate-50 py-12 min-h-screen font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-6 text-slate-700">
            
            <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                <Shield className="w-5.5 h-5.5" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">Privacy Policy</h1>
                <p className="text-xs text-slate-400 font-medium">Last updated: July 3, 2026</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed">
              At <strong>Bharat High Associates</strong>, we value your trust and are committed to protecting the privacy and confidentiality of the personal and commercial financial records you share with us. This Privacy Policy details how we collect, store, handle, and secure your documentation.
            </p>

            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-blue-600" />
                1. Information We Collect
              </h3>
              <p className="text-sm leading-relaxed">
                To prepare accurate, lender-compliant project reports, CMA data sheets, and government subsidy filings, we collect specific documents, including:
              </p>
              <ul className="list-disc pl-5 text-sm space-y-1">
                <li>Personal Identity Records: PAN Card, Aadhaar Card, Passport photos, and Resumes.</li>
                <li>Commercial Licenses: GSTIN certificates, Shop Act Gumasta licenses, and Udyam MSME registries.</li>
                <li>Financial Statements: Last 3 years Audited balance sheets, current trial balances, and active bank statements.</li>
                <li>Operational Data: Plant and machinery manufacturer quotation sheets, and civil build estimates.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-blue-600" />
                2. How We Use Your Documents
              </h3>
              <p className="text-sm leading-relaxed">
                The financial information and personal files you share are strictly utilized to:
              </p>
              <ul className="list-disc pl-5 text-sm space-y-1">
                <li>Formulate professional, bank-ready project projections and CMA books.</li>
                <li>Submit GST, MSME, and Shop Act licensing applications with relevant state boards on your explicit request.</li>
                <li>Review credit scores (CIBIL) and repayments metrics to optimize loan eligibility.</li>
                <li>Communicate bank query clarifications or subsidy appraisal updates.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-blue-600" />
                3. Absolute Confidentiality & Non-Disclosure
              </h3>
              <p className="text-sm leading-relaxed">
                We maintain a strict zero-sharing policy. Your files are **never** sold, rented, shared, or distributed to third-party marketing networks. Documents are shared exclusively with your designated banking managers or official licensing authorities with your direct consent.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-base font-bold text-slate-900 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-blue-600" />
                4. Data Security Controls
              </h3>
              <p className="text-sm leading-relaxed">
                We implement industry-standard digital controls to protect your folders from unauthorized access. Our cloud-backed storage platforms are encrypted end-to-end, and our staff operates under strict non-disclosure obligations.
              </p>
            </div>

            <p className="text-xs text-slate-400 italic pt-4 border-t border-gray-100">
              For any questions regarding our security protocols, feel free to write to our privacy officer at <a href="mailto:contact@bharathigh.com" className="text-blue-600 hover:underline">contact@bharathigh.com</a>.
            </p>

          </div>
          
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-12 min-h-screen font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-10 space-y-6 text-slate-700">
          
          <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <Scale className="w-5.5 h-5.5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">Terms & Conditions</h1>
              <p className="text-xs text-slate-400 font-medium">Last updated: July 3, 2026</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed">
            Welcome to the official website of <strong>Bharat High Associates</strong>. By accessing our services, calling our advisory lines, or requesting project reports, you agree to comply with and be bound by the following Terms and Conditions.
          </p>

          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-slate-900">1. Nature of Consulting Services</h3>
            <p className="text-sm leading-relaxed">
              Bharat High Associates provides professional financial documentation support, including project reports, CMA spreadsheets, subsidy files, and regulatory registrations. We prepare all documents in standard, lender-compliant layouts using the financial data supplied by the promoter.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-slate-900">2. Accuracy of Shared Documents</h3>
            <p className="text-sm leading-relaxed">
              Clients are entirely responsible for the validity, legal ownership, and accuracy of all invoices, valuations, bills, and tax computations they supply to our advisors. We do not audit or verify the physical existence of assets listed in your reports; we compile them in compliant frameworks based on your explicit representation.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-slate-900">3. Non-Guarantee of Bank Approvals</h3>
            <p className="text-sm leading-relaxed">
              While we guarantee that every project report and CMA file we prepare complies fully with standard RBI credit parameters and lender formats, **final loan approval or subsidy release rests entirely in the discretion of the respective banking credit committee or government department**. We do not guarantee, promise, or underwrite final credit sanctions.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-slate-900">4. Client Modifications & Advisory Support</h3>
            <p className="text-sm leading-relaxed">
              We provide comprehensive post-delivery support. If your bank manager raises query clarifications regarding balance sheet depreciation or ratio layouts, we will perform necessary modifications in your financial models free of cost within specified periods.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-slate-900">5. Governing Law</h3>
            <p className="text-sm leading-relaxed">
              Any dispute arising out of or related to our services shall be subject to the exclusive jurisdiction of the competent courts in Pune, Maharashtra.
            </p>
          </div>

          <p className="text-xs text-slate-400 italic pt-4 border-t border-gray-100">
            For official corporate clarifications, you can email us at <a href="mailto:contact@bharathigh.com" className="text-blue-600 hover:underline">contact@bharathigh.com</a>.
          </p>

        </div>
        
      </div>
    </div>
  );
}
