import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  schemaMarkup?: object;
}

export default function SEOHead({ title, description, path, schemaMarkup }: SEOHeadProps) {
  useEffect(() => {
    // Update Document Title
    const finalTitle = `${title} | Bharat High Associates - All Types of Business Loan Project Report`;
    document.title = finalTitle;

    // Update Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Update Open Graph Tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', finalTitle);

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', description);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', `https://bharathigh.com${path}`);

    // Inject Structured Schema Markup (JSON-LD)
    const existingSchema = document.getElementById('seo-jsonld-schema');
    if (existingSchema) {
      existingSchema.remove();
    }

    const defaultSchema = {
      '@context': 'https://schema.org',
      '@type': 'FinancialService',
      'name': 'Bharat High Associates',
      'alternateName': 'BHA Financial Documentation',
      'url': 'https://bharathigh.com',
      'logo': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=200',
      'contactPoint': [
        {
          '@type': 'ContactPoint',
          'telephone': '+91-7350040406',
          'contactType': 'customer support',
          'areaServed': 'IN',
          'availableLanguage': ['en', 'hi', 'mr', 'kn', 'te']
        },
        {
          '@type': 'ContactPoint',
          'telephone': '+91-7276863245',
          'contactType': 'financial consultancy',
          'areaServed': 'IN',
          'availableLanguage': ['en', 'hi', 'mr']
        }
      ],
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Flat No. 105, Rajveer Heights, Near JSPM College Gate No. 1, Mokarwadi, Narhe',
        'addressLocality': 'Pune',
        'addressRegion': 'Maharashtra',
        'postalCode': '411046',
        'addressCountry': 'IN'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': '18.4418',
        'longitude': '73.8188'
      },
      'sameAs': [
        'https://wa.me/917350040406'
      ],
      'description': 'Professional Project Reports, CMA Data, Bank Loan Documentation, Subsidy Reports, NGO Funding Proposals, GST, MSME, and ITR filing services across India.'
    };

    const targetSchema = schemaMarkup ? { ...defaultSchema, ...schemaMarkup } : defaultSchema;

    const script = document.createElement('script');
    script.id = 'seo-jsonld-schema';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(targetSchema);
    document.head.appendChild(script);

  }, [title, description, path, schemaMarkup]);

  return null;
}
