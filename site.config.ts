import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Mama Made Meals",
  tagline: "Grazing tables, dessert tables, finger foods and event setups from a Milton caterer, pre order only.",
  category: "Event catering",
  schemaType: "FoodEstablishment",
  area: "Milton, ON",
  siteUrl: "https://mama-made-meals-ca.vercel.app",

  theme: {
    preset: "catering-events",
    colors: { accent: "#d8b392" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Catering in Milton",
    headline: "Grazing tables and dessert displays",
    subhead: "Mama Made Meals is a Milton caterer for grazing tables, dessert tables, finger foods and customized event setups, including birthdays, baby showers and launches. Pre order only. DM for orders and enquiries.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/mama.made.meals" },
    images: [
      { src: "/images/post-1.jpg", alt: "A dessert table with cherry pastries, fruit and white flowers by Mama Made Meals", width: 720, height: 1280 },
      { src: "/images/post-3.jpg", alt: "A grazing table of fruit, cheese and crackers by Mama Made Meals", width: 1216, height: 2160 },
      { src: "/images/post-8.jpg", alt: "Cupcakes, citrus tarts and sliders on a dessert table by Mama Made Meals", width: 1215, height: 2160 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Grazing tables and dessert displays",
    "Finger foods and customized event setups",
    "Birthdays, baby showers and launches",
    "Milton based, pre order only",
  ],

  about: {
    title: "Welcome to Mama Made Meals",
    body: [
      "Mama Made Meals is a Milton based caterer making grazing tables, dessert tables, finger foods and customized event setups. Recent work includes a book launch table, a baby shower setup and a business grand opening.",
      "Pre order only. DM for orders and enquiries, or to customize a birthday setup.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A dessert table with cherry pastries, fruit and white flowers by Mama Made Meals", width: 720, height: 1280 },
  },

  menu: {
    label: "Menu",
    title: "Event catering",
    variant: "list",
    showPrices: false,
    priceNote: "DM for a quote. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Setups",
        items: [
          { name: "Grazing tables" },
          { name: "Dessert tables and displays" },
          { name: "Finger foods" },
          { name: "Customized event setups", description: "Birthdays, baby showers, a book launch and a business grand opening have been shown." },
        ],
      },
    ],
    footnote: "DM for orders and enquiries. Pre order only.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A dessert table with cherry pastries, fruit and white flowers by Mama Made Meals", caption: "A book launch dessert table", href: "https://www.instagram.com/p/DgY2xFsxswb/" },
      { src: "/images/post-3.jpg", width: 1216, height: 2160, alt: "A grazing table of fruit, cheese and crackers by Mama Made Meals", caption: "A grazing table", href: "https://www.instagram.com/p/DgJ5nR9xOhR/" },
      { src: "/images/post-8.jpg", width: 1215, height: 2160, alt: "Cupcakes, citrus tarts and sliders on a dessert table by Mama Made Meals", caption: "Cupcakes and tarts", href: "https://www.instagram.com/p/DfA2Kf2JE3J/" },
      { src: "/images/post-12.jpg", width: 1320, height: 2347, alt: "A fruit and cheese board with a tray of sandwiches by Mama Made Meals", caption: "A grazing board and finger foods", href: "https://www.instagram.com/p/DeppvezJ5fE/" },
      { src: "/images/post-9.jpg", width: 1215, height: 2160, alt: "A baby shower balloon arch and dessert table by Mama Made Meals", caption: "A baby shower setup", href: "https://www.instagram.com/p/De-2Ho4RCqI/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "mama.made.meals",
    embeds: ["https://www.instagram.com/p/DgY2xFsxswb/", "https://www.instagram.com/p/DgJ5nR9xOhR/", "https://www.instagram.com/p/DfA2Kf2JE3J/"],
  },

  order: {
    label: "How to order",
    title: "Book your event",
    intro: "DM for orders and enquiries. Pre order only. Mama Made Meals is based in Milton.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Mama Made Meals! I would like to enquire about catering.\nEvent date and type:\nNumber of guests:\nGrazing table, desserts or finger foods:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/mama.made.meals" },
    ],
    note: "Milton, ON. Pre order only.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM on Instagram for orders and enquiries. Pre order only." },
    { q: "Where are you based?", a: "Milton, as listed in the bio." },
    { q: "What events do you cater?", a: "Grazing tables, dessert tables, finger foods and customized setups for occasions such as birthdays, baby showers and launches." },
  ],

  contact: {
    title: "Contact",
    area: "Milton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/mama.made.meals/" },
    ],
  },

  seo: {
    title: "Mama Made Meals | Grazing tables in Milton",
    description: "Milton caterer for grazing tables, dessert tables, finger foods and event setups. Pre order only. DM for orders and enquiries.",
    keywords: ["Mama Made Meals", "Milton grazing tables", "Milton catering", "dessert tables Milton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
