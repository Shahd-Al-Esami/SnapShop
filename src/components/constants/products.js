// src/data/products.js
import newArrivals2 from "../../assets/newArrivals2.jpg";
import newArrivals1 from "../../assets/newArrivals1.jpg";
import bestsellers3 from "../../assets/bestsellers3.jpg";
import eyeshadow from "../../assets/eyeshadow.jpg";
import perfum1 from "../../assets/perfum1.jpg";
import skincare from "../../assets/skincare.jpg";

export const COLLECTION_TABS = [
  { id: "bestsellers", label: "Best Sellers" },
  { id: "new-arrivals", label: "New Arrivals" },
];

export const CATEGORY_TABS = [
  { id: "makeup", label: "Makeup" },
  { id: "haircare", label: "Haircare" },
  { id: "skincare", label: "Skincare" },
  { id: "perfume", label: "Perfume" },
];

export const PRODUCTS = [
  // ==========================================
  // MAKEUP — Best Sellers (4 products)
  // ==========================================
  {
    id: "prod-mk-bs-1",
    tab: "bestsellers",
    category: "Makeup",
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
    href: "#product-mk-bs-1",
    variants: [
      { id: "v-mk-bs-1-1", label: "04 Rosewood Dusk", hex: "#A85261", price: 34 },
      { id: "v-mk-bs-1-2", label: "01 Crimson Couture", hex: "#8E1B2B", price: 34 },
      { id: "v-mk-bs-1-3", label: "07 Nude Cashmere", hex: "#C5897B", price: 34 },
    ],
  },
  {
    id: "prod-mk-bs-2",
    tab: "bestsellers",
    category: "Makeup",
    brand: "SOLÉA BEAUTY",
    name: "Soft Pinch Liquid Blush",
    shade: "Petal Flush 03",
    variantType: "shade",
    price: 29,
    badge: "Top Rated",
    badgeType: "gold",
    description:
      "Airy, buildable liquid blush that melts seamlessly onto cheeks for a natural lit-from-within flush.",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    href: "#product-mk-bs-2",
    variants: [
      { id: "v-mk-bs-2-1", label: "Petal Flush 03", hex: "#E07A8C", price: 29 },
      { id: "v-mk-bs-2-2", label: "Sunlit Peach 05", hex: "#E38B6F", price: 29 },
      { id: "v-mk-bs-2-3", label: "Dusty Mauve 08", hex: "#B56576", price: 29 },
    ],
  },
  {
    id: "prod-mk-bs-3",
    tab: "bestsellers",
    category: "Makeup",
    brand: "LUMIÈRE PARIS",
    name: "Lash Couture Volume Mascara",
    shade: "Intense Carbon Black",
    variantType: "shade",
    price: 31,
    originalPrice: 38,
    badge: "Sale",
    badgeType: "sale",
    description:
      "Smudge-proof lengthening and curling mascara with a precision hourglass wand for lifted lashes all day.",
    image:
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80",
    href: "#product-mk-bs-3",
    variants: [
      { id: "v-mk-bs-3-1", label: "Intense Carbon Black", hex: "#1A1A1A", price: 31, originalPrice: 38 },
      { id: "v-mk-bs-3-2", label: "Deep Espresso", hex: "#4A2C2A", price: 31, originalPrice: 38 },
    ],
  },
  {
    id: "prod-mk-bs-4",
    tab: "bestsellers",
    category: "Makeup",
    brand: "ATELIER VELVET",
    name: "Precision Waterproof Eyeliner",
    shade: "01 Jet Black",
    variantType: "shade",
    price: 24,
    badge: null,
    badgeType: "gold",
    description:
      "Ultra-fine felt-tip liquid liner delivering crisp, skip-free wings with 16-hour waterproof wear.",
    image:eyeshadow,
    href: "#product-mk-bs-4",
    variants: [
      { id: "v-mk-bs-4-1", label: "01 Jet Black", hex: "#141414", price: 24 },
      { id: "v-mk-bs-4-2", label: "02 Rich Cocoa", hex: "#5A3825", price: 24 },
    ],
  },

  // ==========================================
  // MAKEUP — New Arrivals (3 products)
  // ==========================================
  {
    id: "prod-mk-na-1",
    tab: "new-arrivals",
    category: "Makeup",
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
    href: "#product-mk-na-1",
    variants: [
      { id: "v-mk-na-1-1", label: "Warm Ivory 02", hex: "#E5C1A1", price: 42, originalPrice: 50 },
      { id: "v-mk-na-1-2", label: "Golden Sand 04", hex: "#D1A37C", price: 42, originalPrice: 50 },
      { id: "v-mk-na-1-3", label: "Soft Honey 06", hex: "#B58158", price: 42, originalPrice: 50 },
    ],
  },
  {
    id: "prod-mk-na-2",
    tab: "new-arrivals",
    category: "Makeup",
    brand: "LUMIÈRE PARIS",
    name: "Golden Hour Eye Palette",
    shade: "Warm Bronze Edition",
    variantType: "shade",
    price: 64,
    badge: "New",
    badgeType: "gold",
    description:
      "Nine velvety mattes and metallic foils curated for effortless daytime warmth to evening glam.",
    image: eyeshadow,
    href: "#product-mk-na-2",
    variants: [
      { id: "v-mk-na-2-1", label: "Warm Bronze Edition", hex: "#B67B56", price: 64 },
      { id: "v-mk-na-2-2", label: "Velvet Rose Edition", hex: "#C28489", price: 64 },
    ],
  },
  {
    id: "prod-mk-na-3",
    tab: "new-arrivals",
    category: "Makeup",
    brand: "ROUGE STUDIO",
    name: "Silk Finish Brush & Lip Duo",
    shade: "Champagne Rose",
    variantType: "shade",
    price: 45,
    badge: null,
    badgeType: "gold",
    description:
      "Ultra-soft synthetic blending brush paired with a hydrating satin lip gloss for effortless glam.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    href: "#product-mk-na-3",
    variants: [
      { id: "v-mk-na-3-1", label: "Champagne Rose", hex: "#D99B9B", price: 45 },
      { id: "v-mk-na-3-2", label: "Caramel Glaze", hex: "#B97D60", price: 45 },
    ],
  },

  // ==========================================
  // HAIRCARE — Best Sellers (3 products)
  // ==========================================
  {
    id: "prod-hc-bs-1",
    tab: "bestsellers",
    category: "Haircare",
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
    href: "#product-hc-bs-1",
    variants: [
      { id: "v-hc-bs-1-1", label: "50 ml", price: 24, originalPrice: 29 },
      { id: "v-hc-bs-1-2", label: "100 ml", price: 39, originalPrice: 46 },
    ],
  },
  {
    id: "prod-hc-bs-2",
    tab: "bestsellers",
    category: "Haircare",
    brand: "VELOURA",
    name: "Keratin Bond Repair Shampoo",
    shade: "250 ml / 8.4 fl. oz.",
    variantType: "size",
    price: 32,
    badge: "Top Rated",
    badgeType: "gold",
    description:
      "Sulfate-free strengthening cleanser formulated with hydrolyzed keratin to repair heat-stressed strands.",
    image:
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
    href: "#product-hc-bs-2",
    variants: [
      { id: "v-hc-bs-2-1", label: "250 ml", price: 32 },
      { id: "v-hc-bs-2-2", label: "500 ml", price: 54 },
    ],
  },
  {
    id: "prod-hc-bs-3",
    tab: "bestsellers",
    category: "Haircare",
    brand: "KÉRA BOTANIQUE",
    name: "Intense Moisture Hair Mask",
    shade: "200 ml / 6.7 fl. oz.",
    variantType: "size",
    price: 44,
    originalPrice: 52,
    badge: "Sale",
    badgeType: "sale",
    description:
      "Deep-conditioning shea butter and avocado mask that restores softness and elasticity in 5 minutes.",
    image:
      "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=800&q=80",
    href: "#product-hc-bs-3",
    variants: [
      { id: "v-hc-bs-3-1", label: "200 ml", price: 44, originalPrice: 52 },
      { id: "v-hc-bs-3-2", label: "400 ml", price: 72, originalPrice: 86 },
    ],
  },

  // ==========================================
  // HAIRCARE — New Arrivals (3 products)
  // ==========================================
  {
    id: "prod-hc-na-1",
    tab: "new-arrivals",
    category: "Haircare",
    brand: "SOLÉA HAIR",
    name: "Thermal Shield Leave-In Spray",
    shade: "150 ml / 5.0 fl. oz.",
    variantType: "size",
    price: 28,
    badge: "New",
    badgeType: "gold",
    description:
      "Lightweight detangling mist protecting hair up to 230°C while locking out humidity and frizz.",
    image:
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=800&q=80",
    href: "#product-hc-na-1",
    variants: [
      { id: "v-hc-na-1-1", label: "150 ml", price: 28 },
      { id: "v-hc-na-1-2", label: "250 ml", price: 41 },
    ],
  },
  {
    id: "prod-hc-na-2",
    tab: "new-arrivals",
    category: "Haircare",
    brand: "AURA SCALP",
    name: "Rosemary & Peptide Scalp Serum",
    shade: "60 ml / 2.0 fl. oz.",
    variantType: "size",
    price: 36,
    badge: null,
    badgeType: "gold",
    description:
      "Concentrated root-revitalizing serum with organic rosemary oil and biotin peptides for fuller-looking hair.",
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    href: "#product-hc-na-2",
    variants: [
      { id: "v-hc-na-2-1", label: "60 ml", price: 36 },
      { id: "v-hc-na-2-2", label: "100 ml", price: 52 },
    ],
  },
  {
    id: "prod-hc-na-3",
    tab: "new-arrivals",
    category: "Haircare",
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
    href: "#product-hc-na-3",
    variants: [
      { id: "v-hc-na-3-1", label: "30 ml", price: 36 },
      { id: "v-hc-na-3-2", label: "75 ml", price: 58 },
    ],
  },

  // ==========================================
  // SKINCARE — Best Sellers (3 products)
  // ==========================================
  {
    id: "prod-sk-bs-1",
    tab: "bestsellers",
    category: "Skincare",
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
    href: "#product-sk-bs-1",
    variants: [
      { id: "v-sk-bs-1-1", label: "30 ml", price: 48 },
      { id: "v-sk-bs-1-2", label: "50 ml", price: 68 },
    ],
  },
  {
    id: "prod-sk-bs-2",
    tab: "bestsellers",
    category: "Skincare",
    brand: "AURA LABS",
    name: "15% Vitamin C Radiance Drops",
    shade: "30 ml / 1.0 fl. oz.",
    variantType: "size",
    price: 54,
    badge: null,
    badgeType: "gold",
    description:
      "Stabilized L-ascorbic acid with ferulic acid and vitamin E to visibly brighten dullness and even skin tone.",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    href: "#product-sk-bs-2",
    variants: [
      { id: "v-sk-bs-2-1", label: "30 ml", price: 54 },
      { id: "v-sk-bs-2-2", label: "50 ml", price: 76 },
    ],
  },
  {
    id: "prod-sk-bs-3",
    tab: "bestsellers",
    category: "Skincare",
    brand: "SOLÉA SUN",
    name: "Invisible Dew SPF 50+ Sunscreen",
    shade: "50 ml / 1.7 fl. oz.",
    variantType: "size",
    price: 35,
    originalPrice: 42,
    badge: "Sale",
    badgeType: "sale",
    description:
      "Zero-white-cast broad-spectrum UV gel-cream enriched with squalane that layers smoothly under makeup.",
    image: skincare,
    href: "#product-sk-bs-3",
    variants: [
      { id: "v-sk-bs-3-1", label: "50 ml", price: 35, originalPrice: 42 },
      { id: "v-sk-bs-3-2", label: "100 ml", price: 58, originalPrice: 68 },
    ],
  },

  // ==========================================
  // SKINCARE — New Arrivals (3 products)
  // ==========================================
  {
    id: "prod-sk-na-1",
    tab: "new-arrivals",
    category: "Skincare",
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
    href: "#product-sk-na-1",
    variants: [
      { id: "v-sk-na-1-1", label: "50 ml", price: 52, originalPrice: 62 },
      { id: "v-sk-na-1-2", label: "100 ml", price: 79, originalPrice: 94 },
    ],
  },
  {
    id: "prod-sk-na-2",
    tab: "new-arrivals",
    category: "Skincare",
    brand: "BOTANICA",
    name: "Niacinamide Pore Refining Toner",
    shade: "150 ml / 5.0 fl. oz.",
    variantType: "size",
    price: 30,
    badge: "New",
    badgeType: "gold",
    description:
      "Alcohol-free balancing essence with 5% niacinamide and centella asiatica to calm redness and refine texture.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80",
    href: "#product-sk-na-2",
    variants: [
      { id: "v-sk-na-2-1", label: "150 ml", price: 30 },
      { id: "v-sk-na-2-2", label: "250 ml", price: 44 },
    ],
  },
  {
    id: "prod-sk-na-3",
    tab: "new-arrivals",
    category: "Skincare",
    brand: "DERMA PURE",
    name: "Gentle Amino Acid Gel Cleanser",
    shade: "200 ml / 6.7 fl. oz.",
    variantType: "size",
    price: 26,
    badge: null,
    badgeType: "gold",
    description:
      "pH-balanced daily facial wash that dissolves makeup and impurities without stripping natural moisture.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    href: "#product-sk-na-3",
    variants: [
      { id: "v-sk-na-3-1", label: "200 ml", price: 26 },
      { id: "v-sk-na-3-2", label: "400 ml", price: 42 },
    ],
  },

  // ==========================================
  // PERFUME — Best Sellers (3 products)
  // ==========================================
  {
    id: "prod-pf-bs-1",
    tab: "bestsellers",
    category: "Perfume",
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
    href: "#product-pf-bs-1",
    variants: [
      { id: "v-pf-bs-1-1", label: "30 ml", price: 54, originalPrice: 65 },
      { id: "v-pf-bs-1-2", label: "50 ml", price: 78, originalPrice: 95 },
      { id: "v-pf-bs-1-3", label: "100 ml", price: 115, originalPrice: 138 },
    ],
  },
  {
    id: "prod-pf-bs-2",
    tab: "bestsellers",
    category: "Perfume",
    brand: "MAISON NOIR",
    name: "Velvet Rose & Saffron Elixir",
    shade: "50 ml / 1.7 fl. oz.",
    variantType: "size",
    price: 89,
    badge: "Top Rated",
    badgeType: "gold",
    description:
      "Opulent Damask rose wrapped in warm golden saffron, cashmere wood, and sensual white amber.",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    href: "#product-pf-bs-2",
    variants: [
      { id: "v-pf-bs-2-1", label: "30 ml", price: 62 },
      { id: "v-pf-bs-2-2", label: "50 ml", price: 89 },
    ],
  },
  {
    id: "prod-pf-bs-3",
    tab: "bestsellers",
    category: "Perfume",
    brand: "ATELIER SCENT",
    name: "Vanilla Cashmere Eau de Parfum",
    shade: "50 ml / 1.7 fl. oz.",
    variantType: "size",
    price: 74,
    originalPrice: 88,
    badge: "-16%",
    badgeType: "sale",
    description:
      "Creamy Madagascar vanilla bean layered with roasted tonka, soft musk, and sunlit sandalwood.",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
    href: "#product-pf-bs-3",
    variants: [
      { id: "v-pf-bs-3-1", label: "30 ml", price: 52, originalPrice: 62 },
      { id: "v-pf-bs-3-2", label: "50 ml", price: 74, originalPrice: 88 },
    ],
  },

  // ==========================================
  // PERFUME — New Arrivals (2 products)
  // ==========================================
  {
    id: "prod-pf-na-1",
    tab: "new-arrivals",
    category: "Perfume",
    brand: "LUMIÈRE PARIS",
    name: "Fleur d'Oranger Soleil",
    shade: "75 ml / 2.5 fl. oz.",
    variantType: "size",
    price: 82,
    badge: "New",
    badgeType: "gold",
    description:
      "Luminous Mediterranean orange blossom sparkling with Calabrian bergamot and airy jasmine petals.",
    image:
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=800&q=80",
    href: "#product-pf-na-1",
    variants: [
      { id: "v-pf-na-1-1", label: "50 ml", price: 65 },
      { id: "v-pf-na-1-2", label: "75 ml", price: 82 },
    ],
  },
  {
    id: "prod-pf-na-2",
    tab: "new-arrivals",
    category: "Perfume",
    brand: "NOCTURNE",
    name: "Smoked Cedar & Musk Extrait",
    shade: "50 ml / 1.7 fl. oz.",
    variantType: "size",
    price: 96,
    badge: null,
    badgeType: "gold",
    description:
      "Long-lasting extrait concentration blending Atlas cedarwood, pink peppercorn, and velvety skin musk.",
    image:perfum1,
    href: "#product-pf-na-2",
    variants: [
      { id: "v-pf-na-2-1", label: "50 ml", price: 96 },
      { id: "v-pf-na-2-2", label: "100 ml", price: 142 },
    ],
  },
];