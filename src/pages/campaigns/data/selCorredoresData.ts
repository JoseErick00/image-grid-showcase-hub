import { CampaignConfig } from '@/components/campaigns/CampaignTemplate';

export const selCorredoresData: CampaignConfig = {
  campaignSlug: "sel-corredores",
  category: "esportes",
  pageTitle: "Seleção para Corredores",
  pageSubtitle: "Os melhores produtos para turbinar sua corrida e melhorar seu desempenho!",
  heroBanner: {
    desktop: "/images/campaigns/sel-corredores-hero-desktop.jpg",
    tablet: "/images/campaigns/sel-corredores-hero-tablet.jpg",
    mobile: "/images/campaigns/sel-corredores-hero-mobile.jpg",
  },
  backLink: {
    url: "/brasil/esportes",
    label: "Voltar para Brasil Esportes",
  },
  seo: {
    title: "Produtos para Corrida - Seleção para Corredores | iNeed Store",
    description: "Os melhores produtos para turbinar sua corrida: tênis, acessórios, suplementos, smartwatches e equipamentos selecionados com os melhores preços!",
    keywords: "corrida, running, tênis corrida, acessórios corredor, meias compressão, smartwatch esportivo, achados, loja de presentes, gadgets, coisas legais, produtos bacanas, Amazon, Shopee, Alibaba, AliExpress, Temu, eBay, Magazine Luiza, Mercado Livre, Americanas.com, Submarino.com",
    canonicalUrl: "https://www.ineedbrasil.com.br/esportes/sel-corredores",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Seleção para Corredores",
      "description": "Os melhores produtos para turbinar sua corrida e melhorar seu desempenho!",
      "url": "https://www.ineedbrasil.com.br/esportes/sel-corredores",
      "publisher": {
        "@type": "Organization",
        "name": "iNeed Store",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.ineedbrasil.com.br/pwa-512x512.png"
        }
      },
      "mainEntity": {
        "@type": "ItemList",
        "name": "Produtos para Corrida",
        "numberOfItems": 18,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Queremos!" },
          { "@type": "ListItem", "position": 2, "name": "Acessórios" },
          { "@type": "ListItem", "position": 3, "name": "+ Achados" }
        ]
      }
    }
  },
  navButtons: [
    { label: "Queremos!", targetId: "section1" },
    { label: "Acessórios", targetId: "section2" },
    { label: "+ Achados", targetId: "section3" },
  ],
  gamificationBanner: "10",
  sections: [
    {
      id: "section1",
      promoBanner: {
        desktop: "/images/campaigns/sel-corredores/promo1-desktop.jpg",
        tablet: "/images/campaigns/sel-corredores/promo1-tablet.jpg",
        mobile: "/images/campaigns/sel-corredores/promo1-mobile.jpg",
        link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1601679862249",
      },
      products: [
        {
          image: "/images/campaigns/sel-corredores/pdt_01.jpg",
          label: "Começa dando um Gás! Kit 2x Gas gel energético",
          link: "https://amzn.to/3K1D6by",
          platform: "amazon",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_02.jpg",
          label: "Kit 3 Shorts Masculino 2 Em 1 Academia & Corrida",
          link: "https://s.shopee.com.br/AKXUf64wTe",
          platform: "shopee",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_03.jpg",
          label: "Está todo mundo usando - Picolinato de Cromo",
          link: "https://amzn.to/4pdX95G",
          platform: "amazon",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_04.jpg",
          label: "Pulseira de corrida - Inteligente e Bonita!",
          link: "https://s.click.aliexpress.com/e/_c3dKMtHB",
          platform: "aliexpress",
          stamp: "Frete Grátis!",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_05.jpg",
          label: "Sabia que existe secador de Sapatos? Olha esse!",
          link: "https://amzn.to/3LCroom",
          platform: "amazon",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_06.jpg",
          label: "Queremos, queremos, queremos!",
          link: "https://s.click.aliexpress.com/e/_c3xuFLy7",
          platform: "aliexpress",
          stamp: "Frete Grátis!",
        },
      ],
    },
    {
      id: "section2",
      promoBanner: {
        desktop: "/images/campaigns/sel-corredores/promo2-desktop.jpg",
        tablet: "/images/campaigns/sel-corredores/promo2-tablet.jpg",
        mobile: "/images/campaigns/sel-corredores/promo2-mobile.jpg",
        link: "https://s.click.aliexpress.com/e/_c34XmNvp",
      },
      products: [
        {
          image: "/images/campaigns/sel-corredores/pdt_07.jpg",
          label: "Adidas - Meias de Compressão.",
          link: "https://amzn.to/3LIA9x2",
          platform: "amazon",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_08.jpg",
          label: "Protetor Zero Atrito Safe Runners 60g",
          link: "https://amzn.to/49dPfEC",
          platform: "amazon",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_09.jpg",
          label: "Liquid IV  - Mistura de Eletrólitos em Pó",
          link: "https://amzn.to/3LFnICf",
          platform: "amazon",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_10.jpg",
          label: "BBB! Bom, Bonito e Barato!",
          link: "https://s.click.aliexpress.com/e/_c3q7p31R",
          platform: "aliexpress",
          stamp: "Frete Grátis!",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_11.jpg",
          label: "Kit 3 Camisetas Poliéster DryFit - Masculina.",
          link: "https://s.shopee.com.br/5VNUrweXVz",
          platform: "shopee",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_12.jpg",
          label: "Short  2 em1 Dryfit - Feminino",
          link: "https://s.shopee.com.br/9fD3q8SwiM",
          platform: "shopee",
        },
      ],
    },
    {
      id: "section3",
      promoBanner: {
        desktop: "/images/campaigns/sel-corredores/promo3-desktop.jpg",
        tablet: "/images/campaigns/sel-corredores/promo3-tablet.jpg",
        mobile: "/images/campaigns/sel-corredores/promo3-mobile.jpg",
        link: "https://s.shopee.com.br/5AkeA3MtCH",
      },
      products: [
        {
          image: "/images/campaigns/sel-corredores/pdt_13.jpg",
          label: "Vende muita na Shopee e todo mundo gosta!",
          link: "https://s.shopee.com.br/LfOjOem8m",
          platform: "shopee",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_14.jpg",
          label: "Para caminhar sem agonizar!",
          link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1601203660948",
          platform: "alibaba",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_15.jpg",
          label: "Mochila Unissex Impermeável. Corrida, Caminhadas e Ciclismo",
          link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1601269638461",
          platform: "shopee",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_16.jpg",
          label: "Esqueceu os fones? Tem uns reservas dentro do relógio!",
          link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1601225342030",
          platform: "alibaba",
          stamp: "Frete Grátis",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_17.jpg",
          label: "BBB, Bom, Bonito e Barato!",
          link: "https://s.click.aliexpress.com/e/_c3cCqE9j",
          platform: "aliexpress",
          stamp: "Frete Grátis!",
        },
        {
          image: "/images/campaigns/sel-corredores/pdt_18.jpg",
          label: "Anel inteligente multi-esporte! Baratinho!",
          link: "https://s.click.aliexpress.com/e/_c4o9VdiZ",
          platform: "aliexpress",
          stamp: "Frete Grátis!",
        },
      ],
    },
  ],
};
