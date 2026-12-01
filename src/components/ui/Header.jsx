// Header.jsx
import { useEffect, useState } from "react";
import Logo1 from "./Logo1";
import AnnouncementBar from "./AnnouncementBar";
import SearchBar from "./SearchBar";
import Button from "./Button";

const NAV_LINKS = [
  { label: "Makeup", href: "#category-makeup" },
  { label: "Skincare", href: "#category-skincare" },
  { label: "Haircare", href: "#category-haircare" },
  { label: "Perfume", href: "#category-perfume" },
  { label: "Brands", href: "#featured-brands" },
  { label: "SALE", href: "#featured-products", isSale: true },
];

const iconBtn =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#1A1A1A] " +
  "transition-colors hover:bg-[#FBD511]/30 min-[380px]:h-9 min-[380px]:w-9 sm:h-11 sm:w-11 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD511] focus-visible:ring-offset-2";

const SaleBadgeIcon = () => (
  <svg
    className="h-3.5 w-3.5 shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M5.25 2.25a3 3 0 00-3 3v4.318a3 3 0 00.879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 005.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3 3.001 0 00-2.122-.879H5.25zM6.375 7.5a1.125 1.125 0 100-2.25 1.125 1.125 0 000 2.25z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Header({ cartCount = 0, onSearch, onOpenCart }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false); // موبايل فقط
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1A1A1A]/10 bg-[#FFFFFF]/95 backdrop-blur-md">
      <AnnouncementBar />

      {/* الصف الأول: لوغو | بحث (وسط، ديسكتوب) | أيقونات */}
{/* الصف الأول: لوغو | بحث (وسط، من 1050px) | أيقونات */}
<div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-2.5 min-[380px]:h-16 min-[380px]:gap-2 min-[380px]:px-3 sm:gap-4 sm:px-6 lg:h-20 lg:px-8 min-[1050px]:grid min-[1050px]:grid-cols-[1fr_minmax(340px,560px)_1fr] min-[1050px]:items-center">        <div className="flex min-w-0 items-center gap-1 justify-self-start min-[380px]:gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen((prev) => !prev);
              setIsSearchOpen(false);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className={`${iconBtn} lg:hidden`}
          >
            {isMobileMenuOpen ? (
              <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* تصغير متدرج للوغو من 500px وحتى 320px */}
          <div className="min-w-0 shrink-0 origin-left max-[500px]:scale-[0.78] max-[380px]:scale-[0.68]">
            <Logo1 />
          </div>
        </div>

        {/* شريط البحث الظاهر دائماً على الديسكتوب */}
        <div className="hidden w-full min-[1050px]:block">
          <SearchBar onSearch={onSearch} />
        </div>

        <div className="flex shrink-0 items-center gap-0.5 justify-self-end sm:gap-2">
          {/* أيقونة البحث للموبايل فقط */}
          <button
            type="button"
            onClick={() => {
              setIsSearchOpen((prev) => !prev);
              setIsMobileMenuOpen(false);
            }}
            aria-label="Search brands or products"
            aria-expanded={isSearchOpen}
            className={`${iconBtn} min-[1050px]:hidden`}
          >
            <svg className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <a href="#account" aria-label="My Account" className={iconBtn}>
            <svg className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.118a7.5 7.5 0 0115 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.5-1.632z" />
            </svg>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping bag with ${cartCount} items`}
            className={`relative ${iconBtn}`}
          >
            <svg className="h-4 w-4 min-[380px]:h-5 min-[380px]:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
            </svg>
            {cartCount > 0 && (
              <span
                key={cartCount}
                className="absolute right-0 top-0 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#FBD511] px-1 text-[9px] font-bold text-[#1A1A1A] ring-2 ring-[#FAF8F5] min-[380px]:h-4 min-[380px]:min-w-4 min-[380px]:text-[10px] sm:right-1 sm:top-1"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* الصف الثاني (ديسكتوب): التصنيفات */}
      <nav
        aria-label="Primary Navigation"
        className="hidden border-t border-[#1A1A1A]/5 lg:block"
      >
        <ul className="mx-auto flex h-12 max-w-7xl items-center justify-center gap-1 px-8 xl:gap-2">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              {link.isSale ? (
                <Button href="#sale-section" variant="sale" size="sm" icon={<SaleBadgeIcon />}>
                  SALE
                </Button>
              ) : (
                <a
                  href={link.href}
                  className="group relative inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-[#1A1A1A]/80 transition-colors hover:text-[#1A1A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD511] focus-visible:ring-offset-2"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-1 h-[3px] origin-left scale-x-0 rounded-full bg-[#FBD511] transition-transform duration-200 group-hover:scale-x-100"
                  />
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* موبايل: شريط البحث القابل للفتح */}
      {isSearchOpen && (

<div className="border-t border-[#1A1A1A]/10 bg-white px-2.5 py-2 min-[380px]:px-3 min-[380px]:py-2.5 sm:px-4 sm:py-3 min-[1050px]:hidden">     
     <div className="mx-auto flex max-w-2xl items-center gap-1.5 sm:gap-2">
            <div className="min-w-0 flex-1">
              <SearchBar
                autoFocus
                onSearch={(q) => {
                  onSearch?.(q);
                  setIsSearchOpen(false);
                }}
                onClose={() => setIsSearchOpen(false)}
              />
            </div>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="h-10 shrink-0 px-1.5 text-xs font-medium text-neutral-600 hover:text-[#1A1A1A] sm:h-11 sm:px-2 sm:text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* موبايل: قائمة التنقل */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="max-h-[75vh] overflow-y-auto border-t border-[#1A1A1A]/10 bg-[#FAF8F5] px-2.5 py-3 min-[380px]:px-3 sm:px-4 sm:py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors sm:px-4 sm:text-base ${
                    link.isSale
                      ? "bg-[#B84A68] font-bold text-[#f9f0f0] hover:bg-[#993c55]"
                      : "font-medium text-[#1A1A1A] hover:bg-[#FBD511]/25"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="opacity-60" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}