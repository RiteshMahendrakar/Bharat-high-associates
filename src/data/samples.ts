import { SampleReport } from '../types';

export const sampleReports: SampleReport[] = [
  {
    id: 'manufacturing-project-report',
    title: 'Manufacturing Project Report',
    description: 'Complete project report for an eco-friendly paper bag manufacturing plant with complete capacity calculations.',
    category: 'Manufacturing',
    imageUrl: '/assets/images/industrial_project_1783144421029.jpg',
    pagesCount: 24,
    format: 'PDF / Excel',
    compliance: 'KVIC / PMEGP Compliant',
    previewData: {
      headers: ['Particulars (In Lakhs)', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Installed Capacity (Bags/Yr)', '1,200,000', '1,200,000', '1,200,000', '1,200,000', '1,200,000'],
        ['Capacity Utilization', '50%', '65%', '75%', '80%', '85%'],
        ['Total Sales Revenue', '₹36.00', '₹46.80', '₹54.00', '₹57.60', '₹61.20'],
        ['Cost of Raw Materials', '₹16.20', '₹21.06', '₹24.30', '₹25.92', '₹27.54'],
        ['Power & Utilities', '₹1.80', '₹2.10', '₹2.40', '₹2.50', '₹2.60'],
        ['Salary & Wages', '₹4.80', '₹5.28', '₹5.81', '₹6.39', '₹7.03'],
        ['Interest on Term Loan', '₹1.20', '₹0.98', '₹0.76', '₹0.54', '₹0.32'],
        ['Projected Net Profit', '₹3.40', '₹5.12', '₹6.85', '₹7.94', '₹9.10'],
        ['DSCR Metric', '1.64', '1.82', '2.04', '2.21', '2.45']
      ]
    }
  },
  {
    id: 'trading-business-project-report',
    title: 'Trading Business Project Report',
    description: 'Project proposal and inventory turnover cycle analysis for a wholesale organic grocery distribution center.',
    category: 'Trading',
    imageUrl: '/assets/images/business_reports_1783144393669.jpg',
    pagesCount: 18,
    format: 'PDF / Excel',
    compliance: 'Bank-Compliant format',
    previewData: {
      headers: ['Financial Indicators (In Lakhs)', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Projected Sales Turnover', '₹45.00', '₹58.50', '₹70.20', '₹77.22', '₹84.94'],
        ['Cost of Trading Purchases', '₹36.00', '₹46.80', '₹56.16', '₹61.78', '₹67.95'],
        ['Gross Margin (20%)', '₹9.00', '₹11.70', '₹14.04', '₹15.44', '₹16.99'],
        ['Selling & Admin Expenses', '₹3.20', '₹3.80', '₹4.20', '₹4.50', '₹4.80'],
        ['Interest on Working Capital', '₹1.10', '₹1.10', '₹1.10', '₹1.10', '₹1.10'],
        ['Net Profit Margin', '₹3.45', '₹5.08', '₹6.74', '₹7.64', '₹8.72'],
        ['Inventory Holding Period', '30 Days', '30 Days', '28 Days', '28 Days', '25 Days']
      ]
    }
  },
  {
    id: 'service-industry-project-report',
    title: 'Service Industry Project Report',
    description: 'Corporate proposal and staffing allocation chart for a digital marketing agency and IT service hub.',
    category: 'Service Industry',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    pagesCount: 16,
    format: 'PDF / Excel',
    compliance: 'Mudra / CGTMSE Compliant',
    previewData: {
      headers: ['Operational Metrics', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Retainer Contract Revenue', '₹28.00L', '₹39.20L', '₹50.96L', '₹61.15L', '₹73.38L'],
        ['One-time Project Revenue', '₹12.00L', '₹15.00L', '₹18.00L', '₹20.00L', '₹22.00L'],
        ['Total Sales Revenue', '₹40.00L', '₹54.20L', '₹68.96L', '₹81.15L', '₹95.38L'],
        ['Employee Salaries (40%)', '₹16.00L', '₹21.68L', '₹27.58L', '₹32.46L', '₹38.15L'],
        ['Software & Tool Subs', '₹2.40L', '₹3.00L', '₹3.50L', '₹3.80L', '₹4.00L'],
        ['Rent & Admin Overhead', '₹4.80L', '₹5.28L', '₹5.81L', '₹6.39L', '₹7.03L'],
        ['Projected Net Profit', '₹11.20L', '₹16.52L', '₹22.51L', '₹28.16L', '₹35.15L']
      ]
    }
  },
  {
    id: 'dairy-farming-report',
    title: 'Dairy Farming Report',
    description: 'NABARD-compliant 10-animal crossbred dairy farm profile containing feed budget and lactation cycles.',
    category: 'Agriculture',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=600',
    pagesCount: 22,
    format: 'PDF / Excel',
    compliance: 'NABARD Subsidy Grade',
    previewData: {
      headers: ['Dairy Metrics', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Number of Animals (Cows)', '10', '10', '10', '10', '10'],
        ['Lactation Days', '2,650', '2,700', '2,600', '2,650', '2,700'],
        ['Dry Days', '1,000', '950', '1,050', '1,000', '950'],
        ['Total Milk Produced (Liters)', '31,800', '32,400', '31,200', '31,800', '32,400'],
        ['Milk Sales Price per Liter', '₹42', '₹44', '₹46', '₹48', '₹50'],
        ['Total Income (Milk & Manure)', '₹13.65L', '₹14.55L', '₹14.65L', '₹15.56L', '₹16.50L'],
        ['Green & Dry Feed Cost', '₹5.40L', '₹5.72L', '₹5.90L', '₹6.15L', '₹6.30L'],
        ['Veterinary Care & Labor', '₹1.20L', '₹1.32L', '₹1.45L', '₹1.60L', '₹1.76L'],
        ['Projected Net Profit', '₹4.20L', '₹4.85L', '₹4.81L', '₹5.32L', '₹5.94L']
      ]
    }
  },
  {
    id: 'restaurant-project-report',
    title: 'Restaurant Project Report',
    description: 'Comprehensive business report for a premium multi-cuisine family restaurant with seat turnover calculations.',
    category: 'Service Industry',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600',
    pagesCount: 20,
    format: 'PDF',
    compliance: 'Bank Loan Format',
    previewData: {
      headers: ['F&B Parameters', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Total Seating Capacity', '60', '60', '60', '60', '60'],
        ['Average Seats Filled/Day', '120', '150', '170', '180', '190'],
        ['Average Billing Size', '₹450', '₹480', '₹510', '₹540', '₹570'],
        ['Annual Turnover', '₹19.44L', '₹25.92L', '₹31.21L', '₹35.42L', '₹39.52L'],
        ['Cost of Ingredients (32%)', '₹6.22L', '₹8.29L', '₹9.99L', '₹11.33L', '₹12.65L'],
        ['Rent & Energy Bills', '₹3.60L', '₹3.80L', '₹4.00L', '₹4.20L', '₹4.40L'],
        ['Kitchen Staff Wages', '₹4.20L', '₹4.62L', '₹5.08L', '₹5.59L', '₹6.15L'],
        ['Projected Net Profit', '₹2.85L', '₹5.24L', '₹7.54L', '₹9.45L', '₹11.18L']
      ]
    }
  },
  {
    id: 'medical-store-report',
    title: 'Medical Store Report',
    description: 'Operational and working capital projections for a retail pharmacy store and surgical dealer.',
    category: 'Trading',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
    pagesCount: 15,
    format: 'PDF / Excel',
    compliance: 'Mudra / SIDBI Compliant',
    previewData: {
      headers: ['Pharmacy Financials', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Projected Medicine Sales', '₹32.00L', '₹41.60L', '₹50.00L', '₹56.00L', '₹62.00L'],
        ['Cost of Wholesale Sourcing', '₹24.00L', '₹31.20L', '₹37.50L', '₹42.00L', '₹46.50L'],
        ['Gross Margin (25%)', '₹8.00L', '₹10.40L', '₹12.50L', '₹14.00L', '₹15.50L'],
        ['Pharmacist & Staff Wage', '₹1.80L', '₹1.98L', '₹2.18L', '₹2.40L', '₹2.64L'],
        ['Rent & Power bills', '₹1.50L', '₹1.60L', '₹1.70L', '₹1.80L', '₹1.90L'],
        ['Projected Net Profit', '₹3.22L', '₹5.02L', '₹6.44L', '₹7.20L', '₹8.08L']
      ]
    }
  },
  {
    id: 'hospital-project-report',
    title: 'Hospital Project Report',
    description: 'High-value multi-specialty 50-bed hospital project profile with medical equipment CAPEX.',
    category: 'Service Industry',
    imageUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600',
    pagesCount: 42,
    format: 'PDF',
    compliance: 'Consortium Bank Grade',
    previewData: {
      headers: ['Clinical Key Indicators', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Number of Beds Operational', '50', '50', '50', '50', '50'],
        ['IPD Bed Occupancy Rate', '55%', '65%', '75%', '80%', '85%'],
        ['OPD Footfall (Per Annum)', '12,500', '15,000', '18,200', '20,000', '22,000'],
        ['Total Clinical Incomes', '₹185.00L', '₹238.00L', '₹292.00L', '₹320.00L', '₹345.00L'],
        ['Doctor Consulting Fees', '₹55.50L', '₹71.40L', '₹87.60L', '₹96.00L', '₹103.50L'],
        ['Nurses & Paramedical Staff', '₹32.00L', '₹35.20L', '₹38.72L', '₹42.59L', '₹46.85L'],
        ['Medical Consumables', '₹22.20L', '₹28.56L', '₹35.04L', '₹38.40L', '₹41.40L'],
        ['Projected Net Profit', '₹18.42L', '₹31.22L', '₹44.80L', '₹51.24L', '₹58.12L']
      ]
    }
  },
  {
    id: 'school-project-report',
    title: 'Education Institute Project Report',
    description: 'Detailed setup plan and fee structures for a CBSE-affiliated primary and secondary school.',
    category: 'Service Industry',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600',
    pagesCount: 30,
    format: 'PDF',
    compliance: 'Trust / State Clearance Format',
    previewData: {
      headers: ['School Parameters', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Total Students Enrolled', '320', '450', '580', '680', '750'],
        ['Average Annual Fee/Student', '₹32,000', '₹34,000', '₹36,000', '₹38,000', '₹40,000'],
        ['Annual Tuition Revenue', '₹102.40L', '₹153.00L', '₹208.80L', '₹258.40L', '₹300.00L'],
        ['Teacher & Staff Salaries', '₹42.00L', '₹48.30L', '₹55.54L', '₹63.87L', '₹73.45L'],
        ['Bus Maintenance & Travel', '₹8.40L', '₹11.20L', '₹14.00L', '₹16.00L', '₹18.00L'],
        ['Building Lease & Power', '₹12.00L', '₹12.60L', '₹13.23L', '₹13.89L', '₹14.58L'],
        ['Projected Surplus Funds', '₹14.22L', '₹32.40L', '₹51.20L', '₹72.10L', '₹89.44L']
      ]
    }
  },
  {
    id: 'transport-business-report',
    title: 'Transport Business Report',
    description: 'Fleet management and log-trip cost evaluation for commercial logistics and truck operations.',
    category: 'Service Industry',
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600',
    pagesCount: 16,
    format: 'PDF / Excel',
    compliance: 'Bank Loan / CGTMSE Format',
    previewData: {
      headers: ['Logistics Metrics', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Fleet Size (10-Ton Trucks)', '5', '8', '10', '10', '10'],
        ['Average Trips/Vehicle/Month', '18', '18', '20', '20', '20'],
        ['Annual Fleet Turnover', '₹108.00L', '₹172.80L', '₹240.00L', '₹240.00L', '₹240.00L'],
        ['Diesel & Fuel Costs (45%)', '₹48.60L', '₹77.76L', '₹108.00L', '₹108.00L', '₹108.00L'],
        ['Driver Salaries & Allowances', '₹12.00L', '₹19.20L', '₹24.00L', '₹24.00L', '₹24.00L'],
        ['Insurance & Annual RTO Taxes', '₹4.50L', '₹7.20L', '₹9.00L', '₹9.00L', '₹9.00L'],
        ['Projected Net Profit', '₹12.45L', '₹18.32L', '₹26.40L', '₹29.12L', '₹31.50L']
      ]
    }
  },
  {
    id: 'hotel-project-report',
    title: 'Hotel Project Report',
    description: 'Feasibility document for a 3-star business hotel with room night tariffs and restaurant menus.',
    category: 'Service Industry',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600',
    pagesCount: 35,
    format: 'PDF',
    compliance: 'Bank Term Loan Format',
    previewData: {
      headers: ['Hotel Indicators', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Total Room Inventory', '30', '30', '30', '30', '30'],
        ['Average Room Occupancy', '50%', '60%', '70%', '75%', '80%'],
        ['Average Daily Room Rate (ADR)', '₹2,500', '₹2,700', '₹3,000', '₹3,200', '₹3,500'],
        ['Annual Lodging Revenues', '₹136.88L', '₹177.39L', '₹229.95L', '₹262.80L', '₹306.60L'],
        ['Food & Beverage Revenues', '₹42.00L', '₹55.00L', '₹70.00L', '₹80.00L', '₹92.00L'],
        ['Hotel Staff Payroll', '₹38.00L', '₹41.80L', '₹45.98L', '₹50.58L', '₹55.64L'],
        ['Electricity & Power charges', '₹16.50L', '₹18.00L', '₹19.50L', '₹21.00L', '₹22.50L'],
        ['Projected Net Profit', '₹22.45L', '₹35.12L', '₹52.40L', '₹64.22L', '₹78.50L']
      ]
    }
  },
  {
    id: 'cold-storage-report',
    title: 'Cold Storage Report',
    description: 'Capital-heavy preservation project profile for agricultural commodities and multi-chamber units.',
    category: 'Agriculture',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600',
    pagesCount: 38,
    format: 'PDF',
    compliance: 'National Horticulture Board (NHB) Compliant',
    previewData: {
      headers: ['Cold Storage Financials', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Storage Capacity (MT)', '5,000', '5,000', '5,000', '5,000', '5,000'],
        ['Capacity Utilization', '60%', '75%', '85%', '90%', '95%'],
        ['Rental Income/Season/MT', '₹2,200', '₹2,400', '₹2,600', '₹2,700', '₹2,800'],
        ['Annual Rental Income', '₹66.00L', '₹90.00L', '₹110.50L', '₹121.50L', '₹133.00L'],
        ['Electricity Bills (HT Line)', '₹18.00L', '₹21.00L', '₹23.00L', '₹24.00L', '₹25.00L'],
        ['Repayments Term Loan EMI', '₹16.50L', '₹15.20L', '₹13.90L', '₹12.60L', '₹11.30L'],
        ['Projected Net Profit', '₹12.45L', '₹26.40L', '₹38.20L', '₹45.12L', '₹52.40L']
      ]
    }
  },
  {
    id: 'warehouse-report',
    title: 'Warehouse Report',
    description: 'Feasibility analysis and lease metrics for industrial logistics parks and FCI godowns.',
    category: 'Agriculture',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600',
    pagesCount: 26,
    format: 'PDF',
    compliance: 'NABARD / AMI Subsidy Compliant',
    previewData: {
      headers: ['Godown Parameters', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Covered Plinth Area (Sq Ft)', '20,000', '20,000', '20,000', '20,000', '20,000'],
        ['Rent / Sq Ft / Month', '₹15', '₹16', '₹17', '₹18', '₹19'],
        ['Annual Lease Incomes', '₹36.00L', '₹38.40L', '₹40.80L', '₹43.20L', '₹45.60L'],
        ['Property Maintenance & Ins', '₹2.40L', '₹2.60L', '₹2.80L', '₹3.00L', '₹3.20L'],
        ['Godown Security Wages', '₹4.80L', '₹5.28L', '₹5.81L', '₹6.39L', '₹7.03L'],
        ['Projected Net Profit', '₹18.22L', '₹20.40L', '₹22.50L', '₹24.80L', '₹26.90L']
      ]
    }
  },
  {
    id: 'solar-project-report',
    title: 'Solar Project Report',
    description: 'Technical grid tie calculations and payback metrics for a 100kW grid-connected rooftop solar unit.',
    category: 'Other',
    imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600',
    pagesCount: 20,
    format: 'PDF',
    compliance: 'MEDA / MNRE Subsidy Format',
    previewData: {
      headers: ['Solar Metrics', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Installed Solar Capacity', '100 kW', '100 kW', '100 kW', '100 kW', '100 kW'],
        ['Units Generated/Annum', '145,000', '142,000', '139,000', '136,000', '133,000'],
        ['Electricity Tariffs Savings/Unit', '₹8.50', '₹9.00', '₹9.50', '₹10.00', '₹10.50'],
        ['Annual Utility Savings', '₹12.32L', '₹12.78L', '₹13.20L', '₹13.60L', '₹13.96L'],
        ['Solar Panel Maintenance', '₹0.80L', '₹0.85L', '₹0.90L', '₹0.95L', '₹1.00L'],
        ['Payback Period Years', '4.2 Yrs', '4.2 Yrs', 'Completed', 'Completed', 'Completed'],
        ['Net Cumulative Cash flow', '₹11.52L', '₹23.45L', '₹35.75L', '₹48.40L', '₹61.36L']
      ]
    }
  },
  {
    id: 'startup-project-report',
    title: 'Startup Project Report',
    description: 'Dynamic financial pitch deck and unit economics structure for a tech SaaS platform.',
    category: 'Service Industry',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600',
    pagesCount: 18,
    format: 'PDF / Pitch Deck',
    compliance: 'Angel / VC Investor format',
    previewData: {
      headers: ['SaaS Metrics', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Active Paying Customers', '1,200', '3,500', '8,200', '15,000', '24,000'],
        ['Monthly Subscription Fee', '₹999', '₹999', '₹1,200', '₹1,200', '₹1,500'],
        ['Annual Run Rate (ARR)', '₹143.85L', '₹419.58L', '₹1,180.80L', '₹2,160.00L', '₹4,320.00L'],
        ['Customer Acquisition (CAC)', '₹1,500', '₹1,400', '₹1,300', '₹1,200', '₹1,100'],
        ['Hosting & Server Bills', '₹12.00L', '₹24.00L', '₹60.00L', '₹108.00L', '₹180.00L'],
        ['Developer Salary bills', '₹48.00L', '₹84.00L', '₹144.00L', '₹240.00L', '₹360.00L'],
        ['Projected Net Cash flows', '₹24.22L', '₹152.40L', '₹612.44L', '₹1,240.20L', '₹2,640.00L']
      ]
    }
  },
  {
    id: 'ngo-project-report',
    title: 'NGO Project Report',
    description: 'Social funding proposal for establishing a vocational training center for rural youth.',
    category: 'NGO',
    imageUrl: '/assets/images/ngo_consultation_1783144407117.jpg',
    pagesCount: 22,
    format: 'PDF',
    compliance: '12A & 80G Grant Compliant',
    previewData: {
      headers: ['NGO Allocations', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Youth Trained (Per Annum)', '120', '200', '300', '400', '500'],
        ['Average Placement Rate', '65%', '72%', '80%', '85%', '90%'],
        ['Target Grant Requirement', '₹15.00L', '₹22.00L', '₹30.00L', '₹35.00L', '₹42.00L'],
        ['Trainer Salaries (45%)', '₹6.75L', '₹9.90L', '₹13.50L', '₹15.75L', '₹18.90L'],
        ['Sewing/Computer Machines', '₹4.50L', '₹3.20L', '₹2.40L', '₹2.10L', '₹1.50L'],
        ['Study Kits & Resources', '₹1.80L', '₹3.20L', '₹4.80L', '₹6.40L', '₹8.00L'],
        ['Projected Admin Reserves', '₹1.95L', '₹5.70L', '₹9.30L', '₹10.75L', '₹13.60L']
      ]
    }
  },
  {
    id: 'trust-project-report',
    title: 'Trust Project Report',
    description: 'Proposal and capital budgeting for a charitable community healthcare trust clinic.',
    category: 'NGO',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600',
    pagesCount: 24,
    format: 'PDF',
    compliance: 'Charity Commissioner Format',
    previewData: {
      headers: ['Trust Clinic Budget', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Patients Treated Free', '3,500', '5,000', '7,200', '9,500', '12,000'],
        ['Total Donor Contributions', '₹18.00L', '₹25.00L', '₹34.00L', '₹45.00L', '₹55.00L'],
        ['Free Medicines Dist', '₹6.40L', '₹9.20L', '₹12.50L', '₹16.40L', '₹20.00L'],
        ['Visiting Doctor Fees', '₹5.20L', '₹6.80L', '₹8.50L', '₹11.20L', '₹13.50L'],
        ['Clinic Rental Costs', '₹3.00L', '₹3.20L', '₹3.40L', '₹3.60L', '₹3.80L'],
        ['Retained Emergency Reserves', '₹3.40L', '₹5.80L', '₹9.60L', '₹13.80L', '₹17.70L']
      ]
    }
  },
  {
    id: 'builder-project-report',
    title: 'Builder Project Report',
    description: 'RERA-compliant construction proposal and inventory absorption schedule for a residential tower.',
    category: 'Other',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600',
    pagesCount: 45,
    format: 'PDF',
    compliance: 'RERA & Commercial Bank Grade',
    previewData: {
      headers: ['Construction Schedule', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Total Residential Flats', '40', '40', '40', 'Completed', 'Completed'],
        ['Flats Booked/Sold', '12', '18', '10', 'Completed', 'Completed'],
        ['Average Price/Flat', '₹45.00L', '₹48.00L', '₹52.00L', 'Completed', 'Completed'],
        ['Annual Cash Collections', '₹180.00L', '₹324.00L', '₹420.00L', '₹120.00L', 'Completed'],
        ['Concrete & Brick Purchases', '₹82.00L', '₹110.00L', '₹65.00L', 'Completed', 'Completed'],
        ['Labor Contractor Bills', '₹32.00L', '₹45.00L', '₹22.00L', 'Completed', 'Completed'],
        ['Interest on Capital Loan', '₹18.50L', '₹14.20L', '₹8.50L', 'Completed', 'Completed'],
        ['Projected Surplus Funds', '₹47.50L', '₹154.80L', '₹324.50L', '₹444.50L', '₹444.50L']
      ]
    }
  },
  {
    id: 'cma-data-sample',
    title: 'CMA Data Sample',
    description: 'Completed RBI credit norm Credit Monitoring Analysis spreadsheet including Balance Sheet audit lines.',
    category: 'Financials',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    pagesCount: 7,
    format: 'Excel Spreadsheet',
    compliance: 'RBI credit guidelines compliant',
    previewData: {
      headers: ['CMA Statements (In Lakhs)', 'Actual 1', 'Actual 2', 'Prov 3', 'Proj 4', 'Proj 5'],
      rows: [
        ['Total Sales Income', '₹120.00', '₹152.00', '₹184.00', '₹230.00', '₹280.00'],
        ['Net Working Capital (NWC)', '₹14.50', '₹19.20', '₹25.40', '₹32.80', '₹40.50'],
        ['Current Assets Total', '₹48.00', '₹62.00', '₹76.00', '₹94.00', '₹115.00'],
        ['Current Liabilities Total', '₹33.50', '₹42.80', '₹50.60', '₹61.20', '₹74.50'],
        ['Current Ratio Metric', '1.43', '1.45', '1.50', '1.53', '1.54'],
        ['Working Capital Gap (WCG)', '₹14.50', '₹19.20', '₹25.40', '₹32.80', '₹40.50'],
        ['MPBF Limit (Method 1)', '₹10.87', '₹14.40', '₹19.05', '₹24.60', '₹30.37'],
        ['DSCR Coverage Ratio', '1.85', '1.92', '2.04', '2.15', '2.32']
      ]
    }
  },
  {
    id: 'dpr-sample',
    title: 'DPR Sample',
    description: 'Detailed industrial project profile detailing machinery specifications and power load schedules.',
    category: 'Financials',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600',
    pagesCount: 82,
    format: 'PDF Document',
    compliance: 'Industrial Development Board Grade',
    previewData: {
      headers: ['DPR Cost heads', 'Indigenous Machines', 'Imported Setup', 'Civil Structures', 'Preoperative', 'Total Margin'],
      rows: [
        ['Land & Site Dev (Owned)', '—', '—', '₹12.00L', '—', '₹12.00L'],
        ['Factory Buildings (Builtup)', '—', '—', '₹45.00L', '—', '₹45.00L'],
        ['Main Industrial Equipment', '₹68.00L', '₹120.00L', '—', '—', '₹188.00L'],
        ['Control Systems & Panels', '₹12.50L', '—', '—', '—', '₹12.50L'],
        ['Preoperative Expense / DSC', '—', '—', '—', '₹8.40L', '₹8.40L'],
        ['Total Project CAPEX', '₹80.50L', '₹120.00L', '₹57.00L', '₹8.40L', '₹265.90L'],
        ['Bank Loan Portion (75%)', '—', '—', '—', '—', '₹199.42L'],
        ['Promoter Share (25%)', '—', '—', '—', '—', '₹66.48L']
      ]
    }
  },
  {
    id: 'financial-projection-sample',
    title: 'Financial Projection Sample',
    description: 'Dynamic five-year financial projection showing projected balance sheets, profit & loss, and key leverage indexes.',
    category: 'Financials',
    imageUrl: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&q=80&w=600',
    pagesCount: 8,
    format: 'Excel Spreadsheet',
    compliance: 'Auditor & Bank Approved',
    previewData: {
      headers: ['Projection Balance Sheet', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Share Capital Promoter', '₹10.00L', '₹10.00L', '₹10.00L', '₹10.00L', '₹10.00L'],
        ['Retained Earnings / reserves', '₹3.42L', '₹8.54L', '₹15.38L', '₹23.32L', '₹32.42L'],
        ['Secured Term Loans Bank', '₹24.00L', '₹19.20L', '₹14.40L', '₹9.60L', '₹4.80L'],
        ['Total Equity & Liabilities', '₹37.42L', '₹37.74L', '₹39.78L', '₹42.92L', '₹47.22L'],
        ['Fixed Assets (Net of Dep)', '₹27.00L', '₹23.00L', '₹19.00L', '₹15.00L', '₹11.00L'],
        ['Current Assets Total', '₹10.42L', '₹14.74L', '₹20.78L', '₹27.92L', '₹36.22L'],
        ['Total Corporate Assets', '₹37.42L', '₹37.74L', '₹39.78L', '₹42.92L', '₹47.22L'],
        ['Debt-to-Equity Gearing', '1.78', '1.04', '0.56', '0.29', '0.11']
      ]
    }
  },
  {
    id: 'msme-business-project-report',
    title: 'MSME Business Project Report',
    description: 'Lender-compliant project report and working capital assessment for Udyam-registered micro & small enterprises.',
    category: 'Manufacturing',
    imageUrl: '/assets/images/business_reports_1783144393669.jpg',
    pagesCount: 20,
    format: 'PDF / Excel',
    compliance: 'Udyam / SIDBI Compliant',
    previewData: {
      headers: ['MSME Financial Indicators', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Total Capital Investment', '₹25.00L', '₹25.00L', '₹25.00L', '₹25.00L', '₹25.00L'],
        ['Projected Sales Income', '₹45.00L', '₹58.50L', '₹70.20L', '₹77.22L', '₹84.94L'],
        ['Gross Margin (22%)', '₹9.90L', '₹12.87L', '₹15.44L', '₹16.99L', '₹18.69L'],
        ['Operating Profit Margin', '₹6.30L', '₹8.40L', '₹10.50L', '₹11.80L', '₹13.20L'],
        ['Bank Loan Interest (WC)', '₹1.10L', '₹1.10L', '₹1.10L', '₹1.10L', '₹1.10L'],
        ['Projected Net Profit', '₹3.45L', '₹5.08L', '₹6.74L', '₹7.64L', '₹8.72L'],
        ['Current Ratio', '1.38', '1.42', '1.45', '1.48', '1.50']
      ]
    }
  },
  {
    id: 'warehouse-project-report',
    title: 'Warehouse Project Report',
    description: 'Financial feasibility study and structural design capital plan for a modern commercial agricultural & goods warehouse.',
    category: 'Other',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600',
    pagesCount: 26,
    format: 'PDF',
    compliance: 'WDRA Compliant / Bank-Compliant',
    previewData: {
      headers: ['Warehouse Cost & Projections', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Civil Infrastructure Capex', '₹85.00L', '₹85.00L', '₹85.00L', '₹85.00L', '₹85.00L'],
        ['Operating Rent Revenue', '₹18.50L', '₹21.28L', '₹24.47L', '₹28.14L', '₹32.36L'],
        ['Handling Charges Income', '₹6.80L', '₹7.82L', '₹8.99L', '₹10.34L', '₹11.89L'],
        ['Total Operating Revenues', '₹25.30L', '₹29.10L', '₹33.46L', '₹38.48L', '₹44.25L'],
        ['Interest on Term Loan', '₹7.22L', '₹6.15L', '₹5.08L', '₹4.01L', '₹2.94L'],
        ['Net Taxable Profits', '₹4.85L', '₹7.42L', '₹10.35L', '₹13.44L', '₹16.85L'],
        ['Debt Service Coverage Ratio', '1.65', '1.82', '2.05', '2.28', '2.54']
      ]
    }
  },
  {
    id: 'cold-storage-project-report',
    title: 'Cold Storage Project Report',
    description: 'Comprehensive business plan for multi-commodity cold storage setup with NHB (National Horticulture Board) subsidy calculations.',
    category: 'Agriculture',
    imageUrl: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600',
    pagesCount: 32,
    format: 'PDF / Excel',
    compliance: 'NHB Subsidy / Nabard Guidelines',
    previewData: {
      headers: ['Cold Storage Financials', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Total Project Outlay', '₹1.50Cr', '₹1.50Cr', '₹1.50Cr', '₹1.50Cr', '₹1.50Cr'],
        ['NABARD eligible Subsidy', '₹52.50L', '₹52.50L', '₹52.50L', '₹52.50L', '₹52.50L'],
        ['Projected Cold Storage Rent', '₹35.50L', '₹41.10L', '₹47.30L', '₹54.40L', '₹62.50L'],
        ['Power & Maintenance Costs', '₹14.20L', '₹15.62L', '₹17.18L', '₹18.90L', '₹20.79L'],
        ['Term Loan Instalment', '₹15.00L', '₹15.00L', '₹15.00L', '₹15.00L', '₹15.00L'],
        ['Net Cash Accruals', '₹11.45L', '₹16.20L', '₹21.80L', '₹27.45L', '₹33.95L'],
        ['DSCR Index', '1.48', '1.68', '1.92', '2.15', '2.40']
      ]
    }
  },
  {
    id: 'trust-funding-project-report',
    title: 'Trust Funding Project Report',
    description: 'Fund utilization proposal and program budget spreadsheet for registered educational & public charitable trusts.',
    category: 'NGO',
    imageUrl: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=600',
    pagesCount: 18,
    format: 'PDF',
    compliance: 'Income Tax Sec 12A / 80G Compliant',
    previewData: {
      headers: ['Trust Program Budgets', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['General Public Donations', '₹15.00L', '₹18.50L', '₹22.20L', '₹26.64L', '₹31.96L'],
        ['Institutional CSR Grants', '₹12.00L', '₹15.00L', '₹20.00L', '₹25.00L', '₹30.00L'],
        ['Total Funding Receipts', '₹27.00L', '₹33.50L', '₹42.20L', '₹51.64L', '₹61.96L'],
        ['Vocational Course Costs', '₹11.50L', '₹13.20L', '₹15.84L', '₹19.00L', '₹22.80L'],
        ['Healthcare Camp Budgets', '₹6.20L', '₹7.50L', '₹9.00L', '₹11.00L', '₹13.50L'],
        ['Administrative Overheads', '₹4.30L', '₹4.80L', '₹5.40L', '₹6.20L', '₹7.10L'],
        ['Surplus Deployed to Corpus', '₹5.00L', '₹8.00L', '₹11.96L', '₹15.44L', '₹18.56L']
      ]
    }
  },
  {
    id: 'builder-housing-project-report',
    title: 'Builder Housing Project Report',
    description: 'High-value construction finance model and cash-flow projection for multi-story residential real estate projects.',
    category: 'Other',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600',
    pagesCount: 38,
    format: 'PDF / Financial Model',
    compliance: 'RERA & Bank Finance Compliant',
    previewData: {
      headers: ['Construction Finance Cashflow', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'],
      rows: [
        ['Residential Flat Sales', '₹1.20Cr', '₹3.40Cr', '₹5.60Cr', '₹2.80Cr', '₹80.00L'],
        ['Promoter Capital Infused', '₹60.00L', '₹20.00L', '₹0.00L', '₹0.00L', '₹0.00L'],
        ['Bank Construction Loan', '₹1.50Cr', '₹1.00Cr', '₹0.00L', '₹0.00L', '₹0.00L'],
        ['Total Cash Inflows', '₹3.30Cr', '₹4.60Cr', '₹5.60Cr', '₹2.80Cr', '₹80.00L'],
        ['Land & Approvals Capex', '₹1.10Cr', '₹15.00L', '₹0.00L', '₹0.00L', '₹0.00L'],
        ['Construction Costs (Hard)', '₹1.30Cr', '₹2.20Cr', '₹1.80Cr', '₹40.00L', '₹10.00L'],
        ['Loan Principal Repayments', '₹0.00L', '₹40.00L', '₹1.20Cr', '₹90.00L', '₹0.00L']
      ]
    }
  }
];
