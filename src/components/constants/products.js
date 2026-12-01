// src/data/products.js
import newArrivals2 from "../../assets/newArrivals2.jpg";
import newArrivals1 from "../../assets/newArrivals1.jpg";
import bestsellers3 from "../../assets/bestsellers3.jpg";
import eyeshadow from "../../assets/eyeshadow.jpg";

export const PRODUCT_TABS = [
  { id: "bestsellers", label: "Best Sellers" },
  { id: "new-arrivals", label: "New Arrivals" },
];

export const PRODUCTS = [
  // Bestsellers (2 products with discount)
  {
    id: "prod-1",
    tab: "bestsellers",
    brand: "LUMIÈRE PARIS",
    name: "Velvet Matte Lip Elixir",
    shade: "04 Rosewood Dusk",
    variantType: "shade",
    price: 34,
    badge: null,
    badgeType: "gold",
    description:
      "Weightless velvet-matte liquid lipstick infused with rosehip oil for smooth, non-drying all-day color.",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    href: "#product-1",
    variants: [
      { id: "v-1-rosewood", label: "04 Rosewood Dusk", hex: "#A85261", price: 34 },
      { id: "v-1-crimson", label: "01 Crimson Couture", hex: "#8E1B2B", price: 34 },
      { id: "v-1-cashmere", label: "07 Nude Cashmere", hex: "#C5897B", price: 34 },
      { id: "v-1-berry", label: "09 Spiced Berry", hex: "#6E2339", price: 34 },
    ],
  },
  {
    id: "prod-2",
    tab: "bestsellers",
    brand: "AURA LABS",
    name: "Hyaluronic Barrier Serum",
    shade: "30 ml / 1.0 fl. oz.",
    variantType: "size",
    price: 48,
    badge: "Top Rated",
    badgeType: "gold",
    description:
      "Multi-weight hyaluronic acid complex with panthenol to deeply hydrate and reinforce the skin barrier.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    href: "#product-2",
    variants: [
      { id: "v-2-30ml", label: "30 ml", price: 48 },
      { id: "v-2-50ml", label: "50 ml", price: 68 },
    ],
  },
  {
    id: "prod-3",
    tab: "bestsellers",
    brand: "MAISON NOIR",
    name: "Amber Oud Eau de Parfum",
    shade: "50 ml / 1.7 fl. oz.",
    variantType: "size",
    price: 78,
    originalPrice: 95,
    badge: "Sale",
    badgeType: "sale",
    description:
      "Rich smoky amber blended with aged oud wood, warm saffron, and subtle vanilla resin.",
    image: bestsellers3,
    href: "#product-3",
    variants: [
      { id: "v-3-30ml", label: "30 ml", price: 54, originalPrice: 65 },
      { id: "v-3-50ml", label: "50 ml", price: 78, originalPrice: 95 },
      { id: "v-3-100ml", label: "100 ml", price: 115, originalPrice: 138 },
    ],
  },
  {
    id: "prod-4",
    tab: "bestsellers",
    brand: "VELOURA",
    name: "Silk Repair Hair Oil",
    shade: "100 ml / 3.4 fl. oz.",
    variantType: "size",
    price: 39,
    originalPrice: 46,
    badge: "-15%",
    badgeType: "sale",
    description:
      "Cold-pressed argan and camellia elixir that tames frizz and restores mirror-like shine without heaviness.",
    image:
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
    href: "#product-4",
    variants: [
      { id: "v-4-50ml", label: "50 ml", price: 24, originalPrice: 29 },
      // { id: "v-4-100ml", label: "100 ml", price: 39, originalPrice: 46 },
    ],
  },

  // New Arrivals (2 products with discount)
  {
    id: "prod-5",
    tab: "new-arrivals",
    brand: "SOLÉA BEAUTY",
    name: "Dewy Peptide Skin Tint",
    shade: "Warm Ivory 02",
    variantType: "shade",
    price: 42,
    originalPrice: 50,
    badge: "Sale",
    badgeType: "sale",
    description:
      "Breathable sheer-to-medium skin tint powered by peptides and squalane for a natural luminous finish.",
    image: newArrivals1,
    href: "#product-5",
    variants: [
      { id: "v-5-ivory", label: "Warm Ivory 02", hex: "#E5C1A1", price: 42, originalPrice: 50 },
      { id: "v-5-sand", label: "Golden Sand 04", hex: "#D1A37C", price: 42, originalPrice: 50 },
      { id: "v-5-honey", label: "Soft Honey 06", hex: "#B58158", price: 42, originalPrice: 50 },
      { id: "v-5-caramel", label: "Rich Caramel 08", hex: "#8B5A38", price: 42, originalPrice: 50 },
    ],
  },
  {
    id: "prod-6",
    tab: "new-arrivals",
    brand: "BOTANICA",
    name: "Ceramide Cloud Moisturizer",
    shade: "50 ml / 1.7 fl. oz.",
    variantType: "size",
    price: 52,
    originalPrice: 62,
    badge: "-16%",
    badgeType: "sale",
    description:
      "Whipped barrier-repair cream packed with 5 essential ceramides to calm dryness and lock in moisture.",
    image: newArrivals2,
    href: "#product-6",
    variants: [
      { id: "v-6-50ml", label: "50 ml", price: 52, originalPrice: 62 },
      // { id: "v-6-100ml", label: "100 ml", price: 79, originalPrice: 94 },
    ],
  },
  {
    id: "prod-7",
    tab: "new-arrivals",
    brand: "ATELIER SCENT",
    name: "White Neroli Hair Mist",
    shade: "75 ml / 2.5 fl. oz.",
    variantType: "size",
    price: 58,
    badge: null,
    badgeType: "gold",
    description:
      "Delicate alcohol-light hair perfume with Tunisian neroli blossom, white musk, and silk proteins.",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    href: "#product-7",
    variants: [
      { id: "v-7-30ml", label: "30 ml", price: 36 },
      { id: "v-7-75ml", label: "75 ml", price: 58 },
    ],
  },
  {
    id: "prod-8",
    tab: "new-arrivals",
    brand: "LUMIÈRE PARIS",
    name: "Golden Hour Eye Palette",
    shade: "Warm Bronze Edition",
    variantType: "shade",
    price: 64,
    badge: null,
    badgeType: "gold",
    description:
      "Nine velvety mattes and metallic foils curated for effortless daytime warmth to evening glam.",
    image:eyeshadow,
    href: "#product-8",
    variants: [
      { id: "v-8-bronze", label: "Warm Bronze Edition", hex: "#B67B56", price: 64 },
      { id: "v-8-rose", label: "Velvet Rose Edition", hex: "#C28489", price: 64 },
    ],
  },
];