// src/constants/reviews.js
import sophieSrc from "../../assets/sophie.jpg";
import mayaSrc from "../../assets/maya.jpg";
import amaraSrc from "../../assets/amara.jpg";
import linaSrc from "../../assets/lina.jpg";
import emmaSrc from "../../assets/emma.jpg";
import zoeSrc from "../../assets/zoe.jpg";
import nadiaSrc from "../../assets/nadia.jpg";
import serumSrc from "../../assets/serum.jpg";
import lipstickSrc from "../../assets/lipstick.jpg";
import creamSrc from "../../assets/cream.jpg";
import mascaraSrc from "../../assets/mascara.jpg";
import foundationSrc from "../../assets/foundation.jpg";
import oilSrc from "../../assets/oil.jpg";

const sophie = { url: sophieSrc };
const maya = { url: mayaSrc };
const amara = { url: amaraSrc };
const lina = { url: linaSrc };
const emma = { url: emmaSrc };
const zoe = { url: zoeSrc };
const nadia = { url: nadiaSrc };
const serum = { url: serumSrc };
const lipstick = { url: lipstickSrc };
const cream = { url: creamSrc };
const mascara = { url: mascaraSrc };
const foundation = { url: foundationSrc };
const oil = { url: oilSrc };

const reviews = [
  {
    id: 1,
    name: "Sophie Laurent",
    handle: "Paris",
    product: "Vitamin C Glow Serum",
    rating: 5,
    tag: "Skincare",
    text: "One week in and my skin looks lit from within. Lightweight, absorbs instantly — it's now non-negotiable in my morning routine.",
    date: "2 days ago",
    verified: true,
    avatar: sophie.url,
    productImage: serum.url,
  },
  {
    id: 2,
    name: "Maya Chen",
    handle: "New York",
    product: "Matte Lipstick — Noir",
    rating: 5,
    tag: "Makeup",
    text: "Stays put all day and never dries my lips. The packaging alone feels like luxury.",
    date: "1 week ago",
    verified: true,
    avatar: maya.url,
    productImage: lipstick.url,
  },
  {
    id: 3,
    name: "Amara Okafor",
    handle: "London",
    product: "Overnight Repair Cream",
    rating: 4,
    tag: "Skincare",
    text: "Deep hydration with a calm, subtle scent. Please release a bigger jar!",
    date: "2 weeks ago",
    verified: true,
    avatar: amara.url,
    productImage: cream.url,
  },
  {
    id: 4,
    name: "Lina Haddad",
    handle: "Dubai",
    product: "Volume Mascara",
    rating: 5,
    tag: "Makeup",
    text: "Best mascara I've tried. Full volume, zero clumps, and it arrived in two days.",
    date: "3 weeks ago",
    verified: false,
    avatar: lina.url,
    productImage: mascara.url,
  },
  {
    id: 5,
    name: "Emma Rossi",
    handle: "Milan",
    product: "Silk Foundation",
    rating: 5,
    tag: "Makeup",
    text: "Skin-like coverage with a velvet finish. The shade finder nailed my match first try.",
    date: "1 month ago",
    verified: true,
    avatar: emma.url,
    productImage: foundation.url,
  },
  {
    id: 6,
    name: "Zoe Martin",
    handle: "Toronto",
    product: "Cleansing Oil",
    rating: 4,
    tag: "Skincare",
    text: "Melts every trace of makeup in one go, no irritation on my sensitive skin.",
    date: "1 month ago",
    verified: true,
    avatar: zoe.url,
    productImage: oil.url,
  },
];

const featured = {
  name: "Nadia Benali",
  role: "Beauty editor · Verified buyer",
  quote:
    "I've tried every luxury brand out there. Lumière is the first that actually changed my skin — and my confidence.",
  avatar: nadia.url,
};

const ratingBreakdown = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 12 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 1 },
];

const REVIEWS_SUMMARY = {
  averageRating: "4.9",
  totalReviews: "12k+",
  verifiedBadge: "Verified Buyers",
};

export { featured, ratingBreakdown, reviews, reviews as CUSTOMER_REVIEWS, REVIEWS_SUMMARY };