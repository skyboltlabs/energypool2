import React from 'react';

const SITE_URL = 'https://energypool.co.zw';
const DEFAULT_OG_IMAGE =
  'https://raw.githubusercontent.com/skyboltlabs/energypool2/refs/heads/main/assets/roof_torch.jpg';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
  type?: 'website' | 'article' | 'business';
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = [],
  image = DEFAULT_OG_IMAGE,
  url,
  schema,
  type = 'website',
}) => {
  const siteTitle = `${title} | Energy Pool Zimbabwe`;
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = url || `${SITE_URL}${normalizedPath}`;
  const ogType = type === 'business' ? 'business.business' : type;

  const defaultKeywords = [
    'Waterproofing Harare',
    'Deck Waterproofing Zimbabwe',
    'Parapet & IBR Waterproofing',
    'Tile Roof Waterproofing',
    'Retaining Wall Waterproofing',
    'Interior & Exterior Painting Harare',
    'Roof Painting Zimbabwe',
    'Crack Repairs & Wall Preparation',
    'Plumbers Harare',
    'Leaks Blockages & Pipe Repairs',
    'Epoxy Flooring Zimbabwe',
    'Building Maintenance Harare',
    'Energy Pool Investments',
  ];

  const allKeywords = [...new Set([...keywords, ...defaultKeywords])].join(', ');
  const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [];

  return (
    <>
      {/* Primary Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={allKeywords} />
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />

      {/* Geo / Local SEO */}
      <meta name="geo.region" content="ZW-HA" />
      <meta name="geo.placename" content="Harare, Zimbabwe" />
      <meta name="geo.position" content="-17.8252;31.0335" />
      <meta name="ICBM" content="-17.8252, 31.0335" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={siteTitle} />
      <meta property="og:site_name" content="Energy Pool Investments" />
      <meta property="og:locale" content="en_ZW" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD Structured Data */}
      {schemas.map((entry, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </>
  );
};
