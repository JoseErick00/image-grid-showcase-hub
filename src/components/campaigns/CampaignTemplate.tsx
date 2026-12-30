import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CampaignHeroBanner from './CampaignHeroBanner';
import CampaignNavButtons from './CampaignNavButtons';
import CampaignSection from './CampaignSection';
import PlatformRegister from './PlatformRegister';
import TrustBadges from '@/components/TrustBadges';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { type Platform } from '@/utils/platformLogos';
import CategoryBannerGrid from './CategoryBannerGrid';
import GamificationPromoBanner from '@/components/GamificationPromoBanner';
import SectionSpacer from '@/components/SectionSpacer';
import { useBrasilRoute } from '@/hooks/useCurrentDomain';
import { usePageHints } from '@/hooks/usePageHints';
import { getCategoryColor } from '@/contexts/HintBalloonContext';

interface NavButton {
  label: string;
  targetId: string;
}

interface Product {
  image: string;
  label: string;
  link: string;
  platform: Platform;
  stamp?: string;
}

interface Section {
  id: string;
  promoBanner: {
    desktop: string;
    tablet: string;
    mobile: string;
    link: string;
  };
  products: Product[];
}

export interface CampaignConfig {
  campaignSlug?: string;
  category?: 'casa' | 'saude' | 'incriveis' | 'esportes' | 'tech' | 'kids';
  pageTitle: string;
  pageSubtitle: string;
  heroBanner: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  navButtons: NavButton[];
  sections: Section[];
  backLink?: {
    url: string;
    label: string;
  };
  seo?: {
    title: string;
    description: string;
    keywords?: string;
    canonicalUrl?: string;
    ogImage?: string;
    structuredData?: object;
  };
  gamificationBanner?: string;
}

interface CampaignTemplateProps {
  config: CampaignConfig;
}

const CampaignTemplate = ({ config }: CampaignTemplateProps) => {
  const routes = useBrasilRoute();

  // Configure page hints for campaign pages with category color
  usePageHints({
    header: null, // Gerenciado internamente pelo AppDownloadIcon
    lupa: "Clique na lupa para aumentar as imagens",
    favorites: "Salve seus favoritos!",
    borderColor: getCategoryColor(config.category),
  });

  const normalizeBrasilLink = (url: string) => {
    if (!url) return routes.casa;
    if (/^https?:\/\//i.test(url)) return url;

    // On Brazilian domain: strip '/brasil' prefix
    if (routes.prefix === '') {
      return url.replace(/^\/brasil(\/|$)/, '/');
    }

    // On USA domain: ensure '/brasil' prefix for Brasil routes
    if (routes.prefix === '/brasil') {
      if (url === '/') return '/brasil';
      if (url.startsWith('/brasil')) return url;
      return `/brasil${url.startsWith('/') ? url : `/${url}`}`;
    }

    return url;
  };

  const backHref = normalizeBrasilLink(config.backLink?.url || routes.casa);

  const handleShare = async () => {
    try {
      const url = window.location.href;
      const shareData = {
        title: config.pageTitle,
        text: config.pageSubtitle,
        url: url,
      };

      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(url);
        alert('Link copiado para a área de transferência!');
      }
    } catch (error) {
      try {
        const url = window.location.href;
        await navigator.clipboard.writeText(url);
        alert('Link copiado para a área de transferência!');
      } catch (clipboardError) {
        console.log('Share and clipboard failed:', error, clipboardError);
        alert('Não foi possível compartilhar. Copie o endereço manualmente.');
      }
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f7f7f7' }}>
      {/* SEO Tags */}
      {config.seo && <SEO {...config.seo} />}
      
      {/* Hero Banner */}
      <CampaignHeroBanner
        desktop={config.heroBanner.desktop}
        tablet={config.heroBanner.tablet}
        mobile={config.heroBanner.mobile}
        alt={config.pageTitle}
      />
      
      <div className="container mx-auto px-4 py-8">

        {/* Title and Subtitle */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-omne-medium mb-3 max-w-[960px] md:max-w-[840px] mx-auto px-4" style={{ color: '#171717' }}>
            {config.pageTitle}
          </h1>
          <p className="text-xl font-omne-regular text-muted-foreground max-w-[960px] md:max-w-[840px] mx-auto px-4">
            {config.pageSubtitle}
          </p>
        </div>

        {/* Navigation Buttons */}
        <CampaignNavButtons buttons={config.navButtons} />

        {/* Sections */}
        {config.sections.map((section, index) => (
          <div key={index}>
            {/* Engagement Text 1 - Before Section 2 */}
            {index === 1 && (
              <div className="text-center my-12 max-w-[70%] md:max-w-[60%] mx-auto">
                <p className="text-xl md:text-4xl font-omne-medium mb-6" style={{ color: '#171717' }}>
                  Gostou de algum achado? Clica no botão compartilhar e enviar para alguém também ver!
                </p>
                <button 
                  onClick={handleShare}
                  className="hover:opacity-80 transition-opacity cursor-pointer bg-transparent border-none"
                >
                  <img 
                    src="/lovable-uploads/cfae5a27-ced4-4233-abfe-63aceb7a53a8.png" 
                    alt="Compartilhar" 
                    className="w-12 h-12 md:w-14 md:h-14 mx-auto" 
                  />
                </button>
              </div>
            )}

            {/* Engagement Text 2 - Before Section 3 */}
            {index === 2 && (
              <div className="text-center my-12 max-w-[70%] md:max-w-[60%] mx-auto">
                <p className="text-xl md:text-4xl font-omne-medium mb-6" style={{ color: '#171717' }}>
                  Não perca nossa loja de vista, segue a gente no Instagram e no Pinterest!
                </p>
                <div className="flex justify-center gap-8">
                  <a 
                    href="https://www.instagram.com/ineed_brasil" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <img 
                      src="/lovable-uploads/cff5e1b9-fafa-411f-ae1b-144bb3b41ec2.png" 
                      alt="Instagram" 
                      className="w-12 h-12 md:w-14 md:h-14" 
                    />
                  </a>
                  <a 
                    href="https://www.pinterest.com/iNeedShowcase/_profile" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <img 
                      src="/lovable-uploads/7fe6f19c-7dee-4c7a-a6ee-3be3d3ff5f47.png" 
                      alt="Pinterest" 
                      className="w-12 h-12 md:w-14 md:h-14" 
                    />
                  </a>
                </div>
              </div>
            )}

            <CampaignSection
              id={section.id}
              promoBanner={section.promoBanner}
              products={section.products}
              campaignSlug={config.campaignSlug}
              category={config.category}
            />
            
            {/* Gamification Banner - After Section 1 */}
            {index === 0 && config.gamificationBanner && (
              <>
                <SectionSpacer size="lg" />
                <GamificationPromoBanner bannerNumber={config.gamificationBanner} />
              </>
            )}
          </div>
        ))}

        {/* Platform Register Section */}
        <PlatformRegister />

        {/* Trust Badges Section */}
        <TrustBadges />

        {/* Social Media and Back Button */}
        <div className="mt-8 mb-8 flex flex-col items-center gap-6">
          {/* Social Media Icons */}
          <div className="flex justify-center items-center gap-8">
            <a 
              href="https://www.instagram.com/ineed_brasil" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:opacity-80 transition-opacity"
            >
              <img src="/lovable-uploads/cff5e1b9-fafa-411f-ae1b-144bb3b41ec2.png" alt="Instagram" className="w-[30px] h-[30px] mb-2" />
              <p className="font-omne-regular text-sm text-muted-foreground">Segue a gente no Instagram!</p>
            </a>
            <a 
              href="https://www.pinterest.com/iNeedShowcase/_profile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex flex-col items-center hover:opacity-80 transition-opacity"
            >
              <img src="/lovable-uploads/7fe6f19c-7dee-4c7a-a6ee-3be3d3ff5f47.png" alt="Pinterest" className="w-[30px] h-[30px] mb-2" />
              <p className="font-omne-regular text-sm text-muted-foreground">Tem mais no nosso Pinterest!</p>
            </a>
            <button 
              onClick={handleShare}
              className="flex flex-col items-center hover:opacity-80 transition-opacity cursor-pointer bg-transparent border-none"
            >
              <img src="/lovable-uploads/cfae5a27-ced4-4233-abfe-63aceb7a53a8.png" alt="Share" className="w-[30px] h-[30px] mb-2" />
              <p className="font-omne-regular text-sm text-muted-foreground">Envie para um amigo!</p>
            </button>
          </div>

          {/* Back Button */}
          <Button
            variant="outline"
            className="border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white"
            asChild
          >
            <Link to={backHref} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              {config.backLink?.label || "Voltar"}
            </Link>
          </Button>

          {/* Category Banner Grid */}
          {config.category && <CategoryBannerGrid category={config.category} />}
        </div>
      </div>
    </div>
  );
};

export default CampaignTemplate;
