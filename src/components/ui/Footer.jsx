// src/components/layout/Footer.jsx
import { useState } from "react";
import Button from "../ui/Button";

const InstagramIcon = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const PinIcon = () => (
  <svg
    className="h-3.5 w-3.5 shrink-0 text-[#B84A68]"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 22S4 15 4 9a8 8 0 0 1 16 0c0 6-8 13-8 13zm0-11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
  </svg>
);

const ChevronDownIcon = ({ isOpen }) => (
  <svg
    className={`h-4 w-4 shrink-0 text-[#1A1A1A] transition-transform duration-200 sm:hidden ${
      isOpen ? "rotate-180" : ""
    }`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const COLLECTIONS_LINKS = [
  { label: "Bestsellers", href: "#featured-products" },
  { label: "New Arrivals", href: "#featured-products" },
  { label: "Makeup", href: "#collection-makeup" },
  { label: "Skincare", href: "#collection-skincare" },
  { label: "Perfume", href: "#collection-perfume" },
  { label: "Haircare", href: "#collection-haircare" },
  { label: "Brands", href: "#collection-brands" },
  { label: "Limited Editions", href: "#collection-limited Editions" },
];

const SUPPORT_POLICIES_LINKS = [
  { label: "Contact Us", href: "#contact" },
  { label: "Privacy Policy", href: "#privacy-policy" },
  { label: "Terms of Service", href: "#terms-of-service" },
  { label: "Returns & Exchanges", href: "#faq" },
  { label: "Authenticity Guarantee", href: "#faq" },
  { label: "FAQs", href: "#faq" },
];

const footerLinkClass =
  "inline-block text-[#4A4A4A] underline-offset-4 decoration-[#1A1A1A] decoration-[1.5px] transition-colors duration-200 hover:text-[#1A1A1A] hover:underline focus-visible:underline focus:outline-none";

const socialIconClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A]/15 bg-white text-[#1A1A1A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FBD511] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD511]";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (sectionKey) => {
    setOpenSection((prev) => (prev === sectionKey ? null : sectionKey));
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="w-full border-t border-[#1A1A1A]/10 bg-[#FAF8F5] text-[#1A1A1A]">
      <div className="mx-auto max-w-7xl px-3 pt-12 pb-8 sm:px-6 sm:pt-16 lg:px-8">
        {/* الجزء العلوي: النشرة البريدية */}
        <div className="relative overflow-hidden rounded-3xl bg-[#1A1A1A] px-5 py-8 text-white shadow-xl sm:px-10 sm:py-12 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#B84A68]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-10 h-56 w-56 rounded-full bg-[#FBD511]/15 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FBD511]/40 bg-[#FBD511]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FBD511]">
                VIP Beauty Club
              </span>
              <h2 className="mt-3 font-serif text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                Join Our Newsletter
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/75 sm:text-sm">
                Sign up to our newsletter and receive latest offers and updates.
              </p>
            </div>

            <div className="lg:col-span-5">
              {status === "success" ? (
                <div
                  role="status"
                  className="rounded-2xl border border-[#FBD511]/40 bg-white/10 p-4 text-sm text-white backdrop-blur-sm"
                >
                  <p className="font-bold text-[#FBD511]">You&apos;re on the list!</p>
                  <p className="mt-1 text-xs text-white/80">
                    Thank you for subscribing. Watch your inbox for our next luxury beauty drop.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
                >
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="h-11 w-full rounded-full border border-white/15 bg-white/10 px-4 text-xs text-white placeholder:text-white/50 focus:border-[#FBD511] focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#FBD511]/40 sm:text-sm"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="h-11 shrink-0 !rounded-full !bg-[#FBD511] !px-6 !font-extrabold !text-[#1A1A1A] hover:!bg-white"
                  >
                    Subscribe
                  </Button>
                </form>
              )}
              <p className="mt-2.5 text-[11px] text-white/50">
                No spam, ever. Unsubscribe with a single click anytime.
              </p>
            </div>
          </div>
        </div>

        {/* الجزء الأوسط: الهوية، الكوليكشن، السياسات والتواصل، والتوصيل في لبنان */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-b border-[#1A1A1A]/10 pb-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* العمود 1: هوية المتجر وأيقونات التواصل */}
          <div className="pb-4 sm:col-span-2 sm:pb-0 lg:col-span-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-xl font-black tracking-tight text-[#1A1A1A]"
            >
              <span>SNAPAHOLIC</span>
              <span className="rounded-full bg-[#FBD511] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-[#1A1A1A]">
                SHOP
              </span>
            </a>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
              Lebanon&apos;s curated destination for 100% authentic global makeup, skincare, haircare, and niche fragrances across 250+ houses.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="#instagram"
                aria-label="Snapaholicshop on Instagram"
                className={socialIconClass}
              >
                <InstagramIcon />
              </a>
              <a
                href="#facebook"
                aria-label="Snapaholicshop on Facebook"
                className={socialIconClass}
              >
                <FacebookIcon />
              </a>
              <a
                href="#whatsapp"
                aria-label="Snapaholicshop on WhatsApp"
                className={socialIconClass}
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* العمود 2: الكوليكشن (أكورديون على الموبايل، عمود مفتوح على الشاشات الأكبر) */}
          <div className="rounded-2xl border border-[#1A1A1A]/10 bg-white px-4 py-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-2">
            <button
              type="button"
              onClick={() => toggleSection("collections")}
              aria-expanded={openSection === "collections"}
              className="flex w-full items-center justify-between text-left sm:pointer-events-none"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1A1A1A]">
                Collections
              </h3>
              <ChevronDownIcon isOpen={openSection === "collections"} />
            </button>

            <ul
              className={`${
                openSection === "collections" ? "mt-3.5 block" : "hidden"
              } space-y-2.5 text-xs sm:mt-4 sm:block sm:text-sm`}
            >
              {COLLECTIONS_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={footerLinkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 3: سياسة الخصوصية والتواصل (أكورديون على الموبايل، عمود مفتوح على الشاشات الأكبر) */}
          <div className="rounded-2xl border border-[#1A1A1A]/10 bg-white px-4 py-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-3">
            <button
              type="button"
              onClick={() => toggleSection("policies")}
              aria-expanded={openSection === "policies"}
              className="flex w-full items-center justify-between text-left sm:pointer-events-none"
            >
              <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1A1A1A]">
                Help &amp; Policies
              </h3>
              <ChevronDownIcon isOpen={openSection === "policies"} />
            </button>

            <ul
              className={`${
                openSection === "policies" ? "mt-3.5 block" : "hidden"
              } space-y-2.5 text-xs sm:mt-4 sm:block sm:text-sm`}
            >
              {SUPPORT_POLICIES_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={footerLinkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 4: التوصيل في لبنان + العملة USD + Contact Us سريع */}
          <div id="contact" className="pt-2 sm:pt-0 lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1A1A1A]">
              Region &amp; Contact
            </h3>
            <div className="mt-4 rounded-2xl border border-[#1A1A1A]/10 bg-white p-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#1A1A1A]/8 pb-3">
                <div className="flex items-center gap-2">
                  <PinIcon />
                  <span className="text-xs font-bold text-[#1A1A1A]">
                    Lebanon Delivery Only
                  </span>
                </div>
                <span className="text-nowrap rounded-full bg-[#FBD511] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1A1A1A]">
                  USD ($)
                </span>
              </div>

              <p className="mt-2.5 text-[11px] leading-relaxed text-[#6B6B6B]">
                All prices in <strong className="font-semibold text-[#1A1A1A]">USD ($)</strong>. Fast 2–5 day delivery across Lebanon with Cash on Delivery.
              </p>

              <div className="mt-3 border-t border-[#1A1A1A]/8 pt-3 text-xs">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#737373]">
                  Need Assistance?
                </span>
                <a
                  href="mailto:care@snapaholicshop.com"
                  className={`mt-1 font-semibold ${footerLinkClass}`}
                >
                  care@snapaholicshop.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* الشريط السفلي: حقوق الملكية وروابط السياسات */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-[#6B6B6B] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Snapaholicshop. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#privacy-policy" className={footerLinkClass}>
              Privacy Policy
            </a>
            <a href="#terms-of-service" className={footerLinkClass}>
              Terms of Service
            </a>
            <a href="#contact" className={footerLinkClass}>
              Contact Us
            </a>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#1A1A1A]">
              <span className="h-2 w-2 rounded-full bg-[#B84A68]" aria-hidden="true" />
              Cash on Delivery (USD $)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}