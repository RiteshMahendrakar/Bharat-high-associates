import { ServiceItem } from '../types';

export const services: ServiceItem[] = [
  // --- PROJECT REPORTS ---
  {
    id: 'bank-loan-project-reports',
    title: 'Bank Loan Project Reports',
    category: 'project-reports',
    iconName: 'FileText',
    shortDescription: 'Professional, lender-compliant project reports tailored for secure business loan applications across commercial banks.',
    detailedDescription: 'We prepare comprehensive project reports designed to meet the strict assessment criteria of nationalized, private, and cooperative banks in India. Our reports include exhaustive market analysis, raw material studies, operational processes, and flawless financial projections including balance sheets, fund flow statements, and DSCR metrics.',
    benefits: [
      'Lender-compliant formats preferred by leading public and private banks',
      'Realistic financial modeling with verified industry benchmarks',
      'Quick turnaround times with professional executive summaries',
      'Free modifications based on bank feedback or appraisal queries'
    ],
    documentsRequired: [
      'Promoter PAN, Aadhaar, and resume / educational background',
      'Quotation for plant, machinery, or civil construction details',
      'Basic raw material requirements and product pricing estimates',
      'Recent 3 years ITR or Audited financials (if existing business)'
    ]
  },
  {
    id: 'detailed-project-reports',
    title: 'Detailed Project Reports (DPR)',
    category: 'project-reports',
    iconName: 'FolderKanban',
    shortDescription: 'In-depth, granular DPRs for large-scale industrial projects, infrastructure setups, and corporate proposals.',
    detailedDescription: 'A Detailed Project Report (DPR) is a comprehensive plan that serves as a guide for large industrial setups and public-private partnership proposals. Our experts formulate detailed technical specifications, operational timelines, machinery flowcharts, layout plans, and multi-year cash flows to justify capital expenditures.',
    benefits: [
      'Complete end-to-end feasibility and viability analysis',
      'Elaborate market-demand assessment and target demographic insights',
      'Technical architecture mapping and implementation schedules',
      'Lender and investor-grade detailed financial valuation reports'
    ],
    documentsRequired: [
      'Land lease deed or ownership documents and site layout layout plan',
      'Detailed quotations for all machinery and structural engineering works',
      'Electricity, water, and environment clearance approvals / applications',
      'Projected sales capacity, production cycles, and operating shifts'
    ]
  },
  {
    id: 'pmegp-reports',
    title: 'PMEGP Reports',
    category: 'project-reports',
    iconName: 'Sparkles',
    shortDescription: 'Specialized reports conforming to KVIC guidelines for the Prime Minister Employment Generation Programme.',
    detailedDescription: 'We build customized project profiles that strictly follow the rules and formats of the Khadi and Village Industries Commission (KVIC) under the Ministry of MSME. These reports optimize subsidy eligibility (15% to 35%) for manufacturing and service business starters.',
    benefits: [
      'Compliant with KVIC and PMEGP e-Portal guidelines',
      'Formulated to showcase optimum employment generation parameters',
      'Maximizes chances of district task force committee approval',
      'Aligned with subsidy slabs (up to ₹50 Lakhs for Manufacturing, ₹20 Lakhs for Service)'
    ],
    documentsRequired: [
      'Aadhaar card with updated mobile number linked',
      'Education certificate (minimum 8th pass for project > ₹10L manufacturing, > ₹5L service)',
      'Caste certificate / Special category certificate (for higher subsidy eligibility)',
      'Detailed machinery quotation and rent agreement if applicable'
    ]
  },
  {
    id: 'mudra-loan-reports',
    title: 'Mudra Loan Reports',
    category: 'project-reports',
    iconName: 'Coins',
    shortDescription: 'Lender-ready simplified project summaries for Shishu, Kishor, and Tarun category Mudra Loans up to ₹10 Lakhs.',
    detailedDescription: 'The Pradhan Mantri Mudra Yojana (PMMY) offers loans up to ₹10 Lakhs to micro and small businesses. We prepare precise Kishor (above ₹50k up to ₹5L) and Tarun (above ₹5L up to ₹10L) project reports that simplify bank approvals without collateral requirements.',
    benefits: [
      'Simple, easy-to-understand formats preferred by local bank managers',
      'Realistic cash flows demonstrating repayment capacity (DSCR)',
      'Tailored for retail, trading, service, and mini-manufacturing units',
      'Affordable structure with express delivery options'
    ],
    documentsRequired: [
      'Identity proof and address proof of promoters',
      'Business establishment proof (Udyam, GST, or Shop Act)',
      'Estimated list of assets, furniture, or machinery to be purchased',
      'Income details / last 6 months bank statement'
    ]
  },
  {
    id: 'cgtmse-reports',
    title: 'CGTMSE Reports',
    category: 'project-reports',
    iconName: 'ShieldCheck',
    shortDescription: 'Project plans designed for collateral-free MSME credit limits backed by the CGTMSE trust.',
    detailedDescription: 'Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE) allows credit up to ₹5 Crores without collateral. Our CGTMSE-optimized reports highlight strong debt-service metrics, low debt-to-equity ratios, and robust operational plans to build bank confidence.',
    benefits: [
      'Strict adherence to collateral-free underwriting guidelines',
      'Strong emphasis on working capital cycles and cash flow safety',
      'Designed to justify higher credit limits based on true turnover capacity',
      'Direct coordination support during bank verification queries'
    ],
    documentsRequired: [
      'Promoters financial details, Net Worth statements',
      'Detailed list of current assets and projected inventory holding cycles',
      'Vetted quotation of plant and equipment to be purchased',
      'Udyam registration and GST registration (if active)'
    ]
  },
  {
    id: 'manufacturing-project-reports',
    title: 'Manufacturing Project Reports',
    category: 'project-reports',
    iconName: 'Factory',
    shortDescription: 'Detailed process analysis, raw material budgeting, and capacity utilization charts for factories and mills.',
    detailedDescription: 'Manufacturing projects involve complex cost calculations, depreciations, power loads, and labor distributions. Our reports map out daily production capacity, shift utilization, waste percentages, and variable cost structures to give a precise operating picture.',
    benefits: [
      'Accurate depreciation modeling (SLM or WDV method as per IT Act)',
      'Detailed Power, Fuel, and Water utility analysis',
      'Detailed break-even point (BEP) and margin of safety calculations',
      'Comprehensive sensitivity analysis against raw material price fluctuations'
    ],
    documentsRequired: [
      'Land details, build-up area estimates, and civil layout costs',
      'List of machines with complete manufacturer technical quotations',
      'Staffing requirements, salaries, and operating shift pattern',
      'Estimated price of raw materials and wholesale distribution rates'
    ]
  },
  {
    id: 'trading-business-reports',
    title: 'Trading Business Reports',
    category: 'project-reports',
    iconName: 'TrendingUp',
    shortDescription: 'Optimize retail, wholesale, import-export, and distribution business financing proposals.',
    detailedDescription: 'Trading businesses require robust working capital to maintain stock cycles and debtor periods. Our trading reports emphasize inventory turnover ratios, working capital cycles, and cash conversion efficiencies to secure cash credit (CC) limits.',
    benefits: [
      'Clear definition of gross margin structures across product portfolios',
      'Detailed projection of debtor collection periods and supplier credit days',
      'Working capital gap analysis based on MPBF (Maximum Permissible Bank Finance) method',
      'Customized for multi-brand retail, consumer goods distribution, or e-commerce'
    ],
    documentsRequired: [
      'Product list, suppliers info, and target distribution channels',
      'Average monthly stock maintenance requirements',
      'Shop location details (owned or rented)',
      'Details of advance payments from customers or credit terms from vendors'
    ]
  },
  {
    id: 'service-industry-reports',
    title: 'Service Industry Reports',
    category: 'project-reports',
    iconName: 'Briefcase',
    shortDescription: 'Custom funding reports for IT startups, logistics, consulting, and service-based franchises.',
    detailedDescription: 'Services have low physical machinery footprints but high manpower, marketing, and technology requirements. We draft reports showcasing client acquisition models, software subscriptions, service delivery frameworks, and steady recurring revenue projections.',
    benefits: [
      'Specialized operational layout showing service flow processes',
      'Accurate assessment of intellectual capital and initial digital assets',
      'Detailed billing schedules (hourly, subscription, or milestone-based)',
      'Tailored cash flows reflecting minimal inventory but high working margins'
    ],
    documentsRequired: [
      'Brief profile of professional qualifications of founders',
      'Details of recurring contracts, active client agreements, or letters of intent',
      'Infrastructure requirements (computers, server spaces, workspace rent)',
      'Hiring plans and specialized skill-force salary expectations'
    ]
  },
  {
    id: 'agriculture-project-reports',
    title: 'Agriculture Project Reports',
    category: 'project-reports',
    iconName: 'Sprout',
    shortDescription: 'Funding plans for modern farming, high-tech greenhouses, organic cultivation, and allied activities.',
    detailedDescription: 'Allied agricultural activities like poultry, fisheries, goat farming, and hydroponics qualify for extensive institutional funding. Our agriculture project reports integrate NABARD guidelines, seasonal crop calendars, and yield benchmarks to facilitate hassle-free farm credits.',
    benefits: [
      '100% compliant with NABARD (National Bank for Agriculture and Rural Development) standards',
      'Realistic mortality rates, feed conversion ratios, and yield curves',
      'Structured to leverage interest subventions and capital subsidies',
      'Detailed seasonal harvest and cash recovery scheduling'
    ],
    documentsRequired: [
      'Land documents (7/12 extract, 8A form, or lease agreement)',
      'Soil test report and water availability certificate (if available)',
      'Civil construction quotes (for sheds, ponds, polyhouse structures)',
      'Local veterinary support letter or animal purchase quotation'
    ]
  },
  {
    id: 'cold-storage-reports',
    title: 'Cold Storage Reports',
    category: 'project-reports',
    iconName: 'Snowflake',
    shortDescription: 'Capital-intensive preservation projects including multi-commodity units and NHB subsidy reports.',
    detailedDescription: 'Cold storage units are highly energy-intensive and capital-heavy. We prepare comprehensive structural, operational, and financial models that fit the standards of the National Horticulture Board (NHB) and Ministry of Food Processing Industries (MoFPI).',
    benefits: [
      'Optimized for NHB and MIDH capital subsidy applications',
      'Precise thermomechanical power usage and cold chain process mapping',
      'Multi-commodity storage cycles with realistic capacity utilization rates',
      'Robust ROI, IRR, and payback calculations spanning 10-15 years'
    ],
    documentsRequired: [
      'Non-Agricultural (NA) land conversion order and blue-print approval',
      'Technical specification sheet from refrigeration engineers',
      'Detailed structural design and construction civil budget',
      'Electricity board sanction letter for high tension power line'
    ]
  },
  {
    id: 'warehouse-reports',
    title: 'Warehouse Reports',
    category: 'project-reports',
    iconName: 'Warehouse',
    shortDescription: 'In-depth proposals for logistic hubs, FCI standard storage, and rural godowns with WDRA standards.',
    detailedDescription: 'Logistics and warehousing are growing rapidly in India. We design project profiles for scientific storage godowns complying with the Warehousing Development and Regulatory Authority (WDRA) and eligible for NABARD / AMI subsidy schemes.',
    benefits: [
      'Aligned with FCI (Food Corporation of India) or central warehousing standards',
      'Detailed calculation of lease-rent structures and handling charges',
      'Comprehensive debt-repayment analysis with protective coverage indexes',
      'Optimized for rural godown capital investment subsidy schemes'
    ],
    documentsRequired: [
      'Land ownership titles and structural civil drawing approvals',
      'Quotation for weighbridge, material handling equipments, fire systems',
      'Expected contracts with agricultural companies or logistics aggregators',
      'Promoters net worth statements and bank relationships'
    ]
  },

  // --- FINANCIAL DOCUMENTATION ---
  {
    id: 'cma-data',
    title: 'CMA Data',
    category: 'financial-documentation',
    iconName: 'Calculator',
    shortDescription: 'Credit Monitoring Analysis (CMA) report prepared under RBI credit norms for bank limits.',
    detailedDescription: 'The CMA Data is a critical multi-statement document required by banks to evaluate working capital needs. We analyze and compile the 7 essential statements including: operating statement, balance sheet analysis, cash flow, changes in working capital, and MPBF.',
    benefits: [
      'RBI credit guidelines compliant formatting',
      'Flawless inter-statement consistency (No discrepancies between balance sheet & cash flow)',
      'Accurate calculation of Current Ratio, Debt-Equity, and MPBF metrics',
      'Prepared and signed off by seasoned financial analysts'
    ],
    documentsRequired: [
      'Audited Financials / Balance Sheets of last 3 financial years',
      'Current Year Provisional Financials up to latest month',
      'Sanction Letter of existing bank loan facilities (if any)',
      'Sales/Revenue projections for next 2 years'
    ]
  },
  {
    id: 'financial-projections',
    title: 'Financial Projections',
    category: 'financial-documentation',
    iconName: 'LineChart',
    shortDescription: 'Multi-year financial forecasting, projections, and sensitivity analysis for corporate pitch decks.',
    detailedDescription: 'We prepare dynamic multi-year financial projections (typically 3 to 10 years) for startups, joint ventures, and mature companies. Our reports contain integrated financial models where changes in revenue assumptions automatically propagate to cash flows and key financial ratios.',
    benefits: [
      'Fully dynamic and customizable financial models',
      'Professional formatting ready for board meetings or venture capitalists',
      'Incorporation of tax rates, depreciation slabs, and interest schedules',
      'Thorough scenario analyses (Best Case, Base Case, Worst Case)'
    ],
    documentsRequired: [
      'Historical financial statements (if active company)',
      'Detailed cost projections (Marketing, Salaries, CAPEX, Rent)',
      'Product pricing details and projected unit sales volume',
      'Funding requirement and planned utilization schedule'
    ]
  },
  {
    id: 'cash-flow-statements',
    title: 'Cash Flow Statements',
    category: 'financial-documentation',
    iconName: 'RefreshCw',
    shortDescription: 'Direct and indirect cash flow models showing operating, investing, and financing liquidities.',
    detailedDescription: 'A business might be highly profitable on paper but still run out of cash. We build clear, monthly/yearly Cash Flow Statements mapping cash movements from Operations, Investments, and Financing activities to demonstrate absolute liquidity health.',
    benefits: [
      'Prepared in accordance with Accounting Standard-3 (AS-3)',
      'Bridges the gap between net income and actual bank cash balances',
      'Essential for securing revolving working capital credit',
      'Highly valued by institutional lenders and equity investors'
    ],
    documentsRequired: [
      'Trial Balance and General Ledger of the active period',
      'Detailed list of outstanding debtors and creditor aging',
      'Information on planned capital asset purchases / disposals',
      'Details of current bank accounts, overdrafts, and active loans'
    ]
  },
  {
    id: 'ratio-analysis',
    title: 'Ratio Analysis',
    category: 'financial-documentation',
    iconName: 'PieChart',
    shortDescription: 'Key profitability, liquidity, solvency, and efficiency ratios analyzed against sector benchmarks.',
    detailedDescription: 'Bankers and rating agencies use financial ratios to determine credit risk scores. We provide a detailed Ratio Analysis report translating complex numbers into clear, positive business indicators like DSCR, Current Ratio, Debtors Velocity, and Gearing.',
    benefits: [
      'Pinpoint accuracy in leverage, liquidity, and asset utilization ratios',
      'Written commentary explaining ratio variations to assist banking officers',
      'Includes industry-average comparative charts for maximum context',
      'Helpful in identifying operational bottlenecks before bank submission'
    ],
    documentsRequired: [
      'Audited Balance Sheet and Profit & Loss statement',
      'Details of stock holding values and credit sales policies',
      'Repayment schedules for all long-term debts'
    ]
  },

  // --- FUNDING & NGO REPORTS ---
  {
    id: 'ngo-project-reports',
    title: 'NGO Project Reports',
    category: 'funding-ngo',
    iconName: 'HeartHandshake',
    shortDescription: 'Funding proposals, social impact studies, and project reports for NGOs, trusts, and societies.',
    detailedDescription: 'Non-Governmental Organizations require highly detailed and emotional yet financially solid reports to secure grants from local governments, foreign donors, and foundations. We write reports emphasizing social return on investment (SROI).',
    benefits: [
      'Highlight targeted social impact metrics and sustainable community benefit models',
      'Clear, transparent utilization and fund-allocation charts',
      'Formatted to fit the grant compliance criteria of global donor groups',
      'Bridges human impact stories with professional project execution plans'
    ],
    documentsRequired: [
      'NGO Registration Certificate (Trust Deed / Society Registration)',
      'Copy of 12A and 80G registrations (if applicable)',
      'Details of targeted social problems, demographic area, and beneficiary size',
      'Last 3 years Audited reports and list of active board members'
    ]
  },
  {
    id: 'csr-funding-reports',
    title: 'CSR Funding Reports',
    category: 'funding-ngo',
    iconName: 'Building2',
    shortDescription: 'Lender and corporate-aligned funding reports to secure Corporate Social Responsibility grants.',
    detailedDescription: 'Under Section 135 of the Indian Companies Act, corporations must spend 2% of profits on CSR. We prepare corporate-ready CSR project proposals that outline target milestones, measurable outcomes, execution timelines, and complete audit structures.',
    benefits: [
      'Structured to fit corporate procurement and evaluation formats',
      'Heavy focus on transparency, third-party audit readiness, and SDGs',
      'Includes exhaustive key performance indicators (KPIs) and project schedules',
      'Ready to present directly to Corporate Boards and CSR Committees'
    ],
    documentsRequired: [
      'NGO CSR-1 registration number from Ministry of Corporate Affairs',
      'Detailed break-up of cost heads (Administrative, Capital, Field expenses)',
      'Photographs, videos, or case studies of previous social works',
      'Detailed execution timelines (Gantt Chart representation)'
    ]
  },
  {
    id: 'subsidy-reports',
    title: 'Subsidy Reports',
    category: 'funding-ngo',
    iconName: 'Percent',
    shortDescription: 'Government scheme capital and interest subsidy documentation support.',
    detailedDescription: 'Governments offer various central and state-level subsidy schemes (CLCSS, TUFS, MoFPI schemes, State Industrial Policies). We analyze eligibility, prepare conforming project reports, and organize files for smooth subsidy submission and inspection.',
    benefits: [
      'In-depth knowledge of current central and state industrial subsidy policies',
      'Ensures files are prepared with appropriate classification of machinery',
      'Minimizes rejection risks on technical or clerical errors',
      'End-to-end guidance from online submission to joint physical inspection'
    ],
    documentsRequired: [
      'Udyam registration and complete industrial licenses',
      'Bank sanction letter and first loan disbursement advice',
      'Original bills, invoices, and payment proof of machinery',
      'Audited Balance Sheets showing additions to fixed assets'
    ]
  },

  // --- REGISTRATIONS & COMPLIANCE ---
  {
    id: 'gst-registration',
    title: 'GST Registration',
    category: 'registrations-compliance',
    iconName: 'Fingerprint',
    shortDescription: 'Hassle-free Goods and Services Tax registration and complete compliance filing advisory.',
    detailedDescription: 'Whether you need new registration under threshold limits, voluntary registrations, or multi-state registrations, we manage your entire GST process. We handle document validation, ARN tracking, and resolving clarification queries raised by GST officers.',
    benefits: [
      'Complete end-to-end processing without manual errors',
      'Optimized selection of HSN and SAC codes for your business activities',
      'Fast delivery of GSTIN certificate directly to your email',
      'Includes one month of free GST filing advisory'
    ],
    documentsRequired: [
      'Promoter PAN Card, Aadhaar Card, and passport photo',
      'Business proof: Electricity bill, Rent Agreement, and NOC from landlord',
      'Cancelled cheque or copy of first page of Bank Passbook',
      'Authorization letter or board resolution (for companies/partnership)'
    ]
  },
  {
    id: 'msme-registration',
    title: 'MSME / Udyam Registration',
    category: 'registrations-compliance',
    iconName: 'Award',
    shortDescription: 'Get your official Ministry of MSME Udyam Certificate to unlock bank subsidies and low interest.',
    detailedDescription: 'Udyam Registration is the key to unlock MSME benefits in India, including cheaper bank loans, collateral-free credit, power tariff concessions, and preference in government tenders. We handle your registration, classifying your business perfectly under micro, small, or medium slabs.',
    benefits: [
      'Instant eligibility for government schemes and priority sector lending',
      'Protects your business against delayed payments under MSMED Act',
      'Exemptions on tender earnest money deposits (EMD) and bank processing charges',
      'Lighter trademark and patent registration government fees (50% rebate)'
    ],
    documentsRequired: [
      'Promoter Aadhaar Card (Must be linked with active mobile number)',
      'Promoter PAN Card',
      'Official Trade Name / Business Name',
      'Primary bank account number and IFSC code'
    ]
  },
  {
    id: 'shop-act-registration',
    title: 'Shop Act Registration',
    category: 'registrations-compliance',
    iconName: 'Store',
    shortDescription: 'Gumasta / Shop & Establishment license processed quickly with regional municipal approvals.',
    detailedDescription: 'Every physical shop or commercial office in India must obtain a Shop & Establishment license (Gumasta in Maharashtra) within 30 days of starting operations. We prepare and submit state-specific forms to ensure instant compliance.',
    benefits: [
      'Mandatory proof for opening a corporate or business current bank account',
      'Ensures full operational compliance under municipal labor regulations',
      'Legally validates physical location of business establishment',
      'Smooth annual renewal tracking with regional updates'
    ],
    documentsRequired: [
      'PAN card and Aadhaar card of the owner/proprietor',
      'Front-facing photo of the shop with the business signboard visible',
      'Proof of property ownership or rental lease agreement',
      'Detailed list of active employees and starting date of business'
    ]
  },
  {
    id: 'itr-filing',
    title: 'ITR Filing',
    category: 'registrations-compliance',
    iconName: 'FileCheck2',
    shortDescription: 'Income Tax Return preparation and filing for salaried individuals, traders, and corporates.',
    detailedDescription: 'Filing correct ITR builds a strong credit score for future bank loans. We assess your income sources (Salary, Business, Capital gains, House property), apply optimal tax saving deductions (80C, 80D), and file ITR 1 to ITR 7 with maximum tax safety.',
    benefits: [
      'Accurate calculations avoiding notices under section 143(1)',
      'Maximizes available tax savings and legitimate deductions',
      'Essential multi-year financial history required for high-value home or business loans',
      'Expert advice on advance tax payments and capital gains restructuring'
    ],
    documentsRequired: [
      'Form 16 from employers (for salaried individuals)',
      'Form 26AS and Annual Information Statement (AIS) from Income Tax portal',
      'Bank statement for the entire financial year',
      'Investment proofs: Life insurance, PPF, medical insurance bills, home loan interest'
    ]
  },
  {
    id: 'business-registration',
    title: 'Business Registration',
    category: 'registrations-compliance',
    iconName: 'ShieldAlert',
    shortDescription: 'Incorporate Sole Proprietorships, Partnerships, LLPs, or Private Limited Companies securely.',
    detailedDescription: 'The structure of your business determines your legal liabilities, taxation, and fundraising capacity. We advise on and register Sole Proprietorships, Partnership Deeds, Limited Liability Partnerships (LLPs), and Private Limited companies with MCA.',
    benefits: [
      'Bespoke legal guidance on selecting the optimal corporate entity',
      'Complete handling of PAN, TAN, Digital Signature (DSC), and DIN processing',
      'Legally vetted Partnership Deeds and Memorandum/Articles of Association (MOA/AOA)',
      'Ready-to-operate corporate kit with certificate of incorporation'
    ],
    documentsRequired: [
      'PAN and Aadhaar of all proposed partners / directors',
      'NOC, electricity bill, or lease deed of registered office space',
      'Passport size photos of directors',
      'Three unique proposed names for the business'
    ]
  },
  {
    id: 'business-documentation-support',
    title: 'Business Documentation Support',
    category: 'registrations-compliance',
    iconName: 'Files',
    shortDescription: 'Expert drafting of custom contracts, agreements, board resolutions, and business paperwork.',
    detailedDescription: 'Beyond bank loans and registrations, standard operations require continuous drafting of legally sound documents. We draft customized Vendor contracts, NDA agreements, Employment contracts, Board Resolutions, and Power of Attorneys.',
    benefits: [
      'Drafted by corporate legal and financial experts',
      'Customized to include industry-specific protective clauses',
      'Reduces legal liabilities and ensures operational continuity',
      '100% digital delivery with expert vetting support'
    ],
    documentsRequired: [
      'Basic operational context and intent of the document',
      'Details of both parties involved (Names, Registrations, Addresses)',
      'Specific commercial terms, timelines, and penalties agreed upon',
      'Prior draft or template (if any reference exists)'
    ]
  }
];
