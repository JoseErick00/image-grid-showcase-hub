import { type CampaignConfig } from '@/components/campaigns/CampaignTemplate';

export const selIncriveis01Data: CampaignConfig = {
  campaignSlug: "sel-incriveis-01",
  category: "incriveis",
  pageTitle: "Os achados mais bacanas da internet estão aqui!",
  pageSubtitle: "Uma seleção das novidades e dos mais bem avaliados nas plataformas (4.5 a 5 estrelas)!",
  heroBanner: {
    desktop: "/images/campaigns/sel-incriveis01-hero-desktop.jpg",
    tablet: "/images/campaigns/sel-incriveis01-hero-tablet.jpg",
    mobile: "/images/campaigns/sel-incriveis01-hero-mobile.jpg",
  },
  backLink: {
    url: "/brasil/incriveis",
    label: "Voltar para Brasil Incríveis"
  },
  seo: {
    title: "Seleção OS INCRÍVEIS 01 - Achados Bacanas da Internet | iNeed Store",
    description: "Os achados mais bacanas da internet! Seleção das novidades e produtos mais bem avaliados nas plataformas com 4.5 a 5 estrelas.",
    keywords: "Novidades, Gadgets, Smart home, Smartwatch, relógios inteligentes, robôs, Smart glasses, Óculos com IA, Fones com tradução, Carregadores, Zoom para celular, Smartphone, Celulares, fones de ouvidos, tênis, óculos de sol, produtos legais, achados online, achados da shopee, achados aliexpress, coisas legais, presentes, natal, carnaval, dias das mães, dia dos pais, dia do amigo, achados, loja de presentes, gadgets, coisas legais, produtos bacanas, Amazon, Shopee, Alibaba, AliExpress, Temu, eBay, Magazine Luiza, Mercado Livre, Americanas.com, Submarino.com",
    canonicalUrl: "https://www.ineedbrasil.com.br/incriveis/sel-incriveis-01",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Seleção OS INCRÍVEIS 01",
      "description": "Os achados mais bacanas da internet! Seleção das novidades e produtos mais bem avaliados nas plataformas.",
      "url": "https://www.ineedbrasil.com.br/incriveis/sel-incriveis-01",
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
        "name": "Achados Incríveis 01",
        "numberOfItems": 18,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Tech & Gadgets"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Estilo"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Mais Achados"
          }
        ]
      }
    }
  },
  navButtons: [
    {
      label: "Encontre +",
      targetId: "tech-gadgets"
    },
    {
      label: "Compartilhe!",
      targetId: "estilo"
    },
    {
      label: "+ Achados",
      targetId: "mais-achados"
    }
  ],
  sections: [
    {
      id: "tech-gadgets",
      promoBanner: {
        desktop: "/images/campaigns/sel-incriveis01-promo1-desktop.jpg",
        tablet: "/images/campaigns/sel-incriveis01-promo1-tablet.jpg",
        mobile: "/images/campaigns/sel-incriveis01-promo1-mobile.jpg",
        link: "https://s.click.aliexpress.com/e/_c3saMzKH"
      },
      products: [
        {
          image: "/images/campaigns/sel-incriveis01/pdt_01.jpg",
          label: "Baratíssima Air Fryer de 12L!",
          link: "https://s.shopee.com.br/6Kx04yfP5X",
          platform: "shopee"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_02.jpg",
          label: "BBB - Bom, Bonito e Barato!",
          link: "https://s.shopee.com.br/5Al3saK94W",
          platform: "shopee"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_03.jpg",
          label: "Esses albúns para Instamax da Shopee",
          link: "https://s.shopee.com.br/9fDTGArtAr",
          platform: "shopee"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_04.jpg",
          label: "Para aumentar o zoom dos celulares!",
          link: "https://s.click.aliexpress.com/e/_c4XColoZ",
          platform: "aliexpress",
          stamp: "Frete Grátis!"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_05.jpg",
          label: "Queremos e queremos!",
          link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1600712991949",
          platform: "alibaba"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_06.jpg",
          label: "Tenha uma mini horta na cozinha!",
          link: "https://s.click.aliexpress.com/e/_c3TyWNy1",
          platform: "aliexpress",
          stamp: "Frete Grátis!"
        }
      ]
    },
    {
      id: "estilo",
      promoBanner: {
        desktop: "/images/campaigns/sel-incriveis01-promo2-desktop.jpg",
        tablet: "/images/campaigns/sel-incriveis01-promo2-tablet.jpg",
        mobile: "/images/campaigns/sel-incriveis01-promo2-mobile.jpg",
        link: "https://amzn.to/4atD1YS"
      },
      products: [
        {
          image: "/images/campaigns/sel-incriveis01/pdt_07.jpg",
          label: "Sem risco de roubos por aproximação!",
          link: "https://amzn.to/48IAWHo",
          platform: "amazon"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_08.jpg",
          label: "Esse tênis de corrida com placa carbono é lindo!",
          link: "https://s.click.aliexpress.com/e/_c4XC6ofx",
          platform: "aliexpress"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_09.jpg",
          label: "Olha essa gracinha para criançada! Amamos!",
          link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1601602742141",
          platform: "alibaba"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_10.jpg",
          label: "BBB - Bom, Bonito e Barato!",
          link: "https://s.shopee.com.br/3AzyI8UViV",
          platform: "shopee"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_11.jpg",
          label: "Razer Teclado para jogos Tartarus Pro",
          link: "https://amzn.to/3Mc0UKH",
          platform: "amazon"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_12.jpg",
          label: "Esse moedor de café elétrico na Amazon!",
          link: "https://amzn.to/4iuOjhP",
          platform: "amazon"
        }
      ]
    },
    {
      id: "mais-achados",
      promoBanner: {
        desktop: "/images/campaigns/sel-incriveis01-promo3-desktop.jpg",
        tablet: "/images/campaigns/sel-incriveis01-promo3-tablet.jpg",
        mobile: "/images/campaigns/sel-incriveis01-promo3-mobile.jpg",
        link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1601418247161"
      },
      products: [
        {
          image: "/images/campaigns/sel-incriveis01/pdt_13.jpg",
          label: "Fone de ouvidos para jogadores na Shopee",
          link: "https://s.shopee.com.br/60KArsaENc",
          platform: "shopee"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_14.jpg",
          label: "Esse óculos de realidade virtual está baratinho na Shopee",
          link: "https://s.shopee.com.br/20o0wVbvqS",
          platform: "shopee"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_15.jpg",
          label: "Umidificador de ar com pingos de chuva!",
          link: "https://s.click.aliexpress.com/e/_c4bH0pbJ",
          platform: "aliexpress",
          stamp: "Frete Grátis!"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_16.jpg",
          label: "Kit de ferramentas elétricas de precisão.",
          link: "https://s.click.aliexpress.com/e/_c3xqYdiH",
          platform: "aliexpress",
          stamp: "Frete Grátis!"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_17.jpg",
          label: "Piscina limpa com tranquilidade!",
          link: "https://s.click.aliexpress.com/e/_c41pMfqd",
          platform: "aliexpress",
          stamp: "Frete Grátis!"
        },
        {
          image: "/images/campaigns/sel-incriveis01/pdt_18.jpg",
          label: "Um mini celular para ter de reserva!",
          link: "https://offer.alibaba.com/cps/0f4752f4?bm=cps&src=saf&productId=1601572093871",
          platform: "alibaba"
        }
      ]
    }
  ]
};
