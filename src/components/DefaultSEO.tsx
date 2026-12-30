import { useLocation } from 'react-router-dom';
import SEO from '@/components/SEO';
import { isUsaPage } from '@/lib/seo';

/**
 * Site-wide tags. Rendered before the page, so a page that declares its own
 * SEO overrides these, and a page that declares none still gets the right
 * address, language and description for its own site.
 */
const DefaultSEO = () => {
  const { pathname } = useLocation();
  const usa = isUsaPage(window.location.hostname, pathname);

  return usa ? (
    <SEO
      title="iNeed Stores - The best finds across every shopping app"
      description="We handpick brilliant products and gadgets from Amazon, AliExpress, Shopee, Temu, Alibaba and eBay and bring them together in one place."
    />
  ) : (
    <SEO
      title="iNeed Brasil - Os melhores achados da internet brasileira!"
      description="Descubra ofertas incríveis e ganhe prêmios compartilhando com amigos!"
    />
  );
};

export default DefaultSEO;
