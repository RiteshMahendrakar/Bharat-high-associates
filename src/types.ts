export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  imageUrl: string;
  tableOfContents: { id: string; text: string }[];
  content: string; // HTML-friendly rich text with sections
  relatedSlugs: string[];
}

export interface SampleReport {
  id: string;
  title: string;
  description: string;
  category: 'Manufacturing' | 'Trading' | 'Service Industry' | 'Agriculture' | 'NGO' | 'Financials' | 'Other';
  imageUrl: string;
  pagesCount: number;
  format: string;
  compliance: string;
  previewData?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'project-reports' | 'financial-documentation' | 'funding-ngo' | 'registrations-compliance';
  iconName: string; // maps to a Lucide icon
  shortDescription: string;
  detailedDescription: string;
  benefits: string[];
  documentsRequired: string[];
}
