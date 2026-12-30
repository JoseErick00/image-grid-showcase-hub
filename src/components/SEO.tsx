import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import {
  BRASIL_BASE_URL,
  USA_BASE_URL,
  absoluteImageUrl,
  buildTitle,
  getCanonicalUrl,
  isUsaPage,
} from '@/lib/seo';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  structuredData?: object;
  noindex?: boolean;
}

const SEO = ({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage,
  structuredData,
  noindex = false,
}: SEOProps) => {
  const { pathname } = useLocation();
  const usa = isUsaPage(window.location.hostname, pathname);
  const base = usa ? USA_BASE_URL : BRASIL_BASE_URL;

  const fullTitle = buildTitle(title);
  const currentUrl = canonicalUrl || getCanonicalUrl(window.location.hostname, pathname);
  const image = absoluteImageUrl(ogImage, base);

  return (
    <Helmet>
      <html lang={usa ? 'en' : 'pt-BR'} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      <link rel="canonical" href={currentUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={usa ? 'iNeed Stores' : 'iNeed Brasil'} />
      <meta property="og:locale" content={usa ? 'en_US' : 'pt_BR'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />

      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
