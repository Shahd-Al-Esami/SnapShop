// Header.jsx
import { useEffect, useState } from "react";
import Logo1 from "./Logo1";
import AnnouncementBar from "./AnnouncementBar";
import SearchBar from "./SearchBar";
import Button from "./Button";

const MAKEUP_SUBMENU = [
  {
    label: "Face",
    href: "#makeup-face",
    children: [
      { label: "Foundation", href: "#makeup-face-foundation" },
      { label: "Concealer", href: "#makeup-face-concealer" },
      { label: "Blush", href: "#makeup-face-blush" },
      { label: "Highlighter", href: "#makeup-face-highlighter" },
      { label: "Setting Powder", href: "#makeup-face-powder" },
    ],
  },
  { label: "Lips", href: "#makeup-lips" },
  { label: "Brushes", href: "#makeup-brushes" },
  {
    label: "Eye",
    href: "#makeup-eye",
    children: [
      { label: "Eye Palette", href: "#makeup-eye-palette" },
      { label: "Eyeliner", href: "#makeup-eyeliner" },
      { label: "Mascara", href: "#makeup-mascara" },
      { label: "Lashes", href: "#makeup-lashes" },
    ],
  },
];

const NAV_LINKS = [
  { label: "Makeup", href: "#category-makeup", submenu: MAKEUP_SUBMENU },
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
      d="M5.25 2.25a3 3 0 00-3 3v4.318a3 3 0 00.879 2.121l9.58 9.581c.92.92 2.39 1.186 3.548.428a18.849 18.849 0 005.441-5.44c.758-1.16.492-2.629-.428-3.548l-9.58-9.581a3.001 3.001 0 00-2.122-.879H5.25zM6.375 7.5a1.125 1.125 0 100-2.25 1.125 1.125 0 000 2.25z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Header({ cartCount = 0, onSearch, onOpenCart }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false); // موبايل فقط
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileMakeupOpen, setIsMobileMakeupOpen] = useState(false);
  const [openMobileSubItem, setOpenMobileSubItem] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
        setIsMobileMakeupOpen(false);
        setOpenMobileSubItem(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1A1A1A]/10 bg-[#FAF8F5]/95 backdrop-blur-md">
      <AnnouncementBar />

      {/* الصف الأول: لوغو | بحث (وسط، من 1050px) | أيقونات */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-2.5 min-[380px]:h-16 min-[380px]:gap-2 min-[380px]:px-3 sm:gap-4 sm:px-6 lg:h-20 lg:px-8 min-[1050px]:grid min-[1050px]:grid-cols-[1fr_minmax(340px,560px)_1fr] min-[1050px]:items-center">
        <div className="flex min-w-0 items-center gap-1 justify-self-start min-[380px]:gap-1.5 sm:gap-3">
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
            <li key={link.label} className={link.submenu ? "group relative" : ""}>
              {link.isSale ? (
                <Button href="#sale-section" variant="sale" size="sm" icon={<SaleBadgeIcon />}>
                  SALE
                </Button>
              ) : (
                <>
                  <a
                    href={link.href}
                    className="group/link relative inline-flex h-10 items-center gap-1 rounded-full px-4 text-sm font-medium text-[#1A1A1A]/80 transition-colors hover:text-[#1A1A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD511] focus-visible:ring-offset-2"
                  >
                    <span>{link.label}</span>
                    {link.submenu && (
                      <svg
                        className="h-3.5 w-3.5 text-[#1A1A1A]/65 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 bottom-1 h-[3px] origin-left scale-x-0 rounded-full bg-[#FBD511] transition-transform duration-200 group-hover/link:scale-x-100"
                    />
                  </a>

                  {/* القائمة المنسدلة القصيرة (4 عناصر) + قائمة جانبية عند Hover على Face و Eye */}
                  {link.submenu && (
                    <div className="invisible pointer-events-none absolute left-0 top-full z-50 w-44 pt-1.5 opacity-0 transition-all duration-150 group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100">
                      <ul className="rounded-xl border border-[#1A1A1A]/10 bg-white py-1.5 shadow-xl">
                        {link.submenu.map((item) => (
                          <li
                            key={item.label}
                            className={item.children ? "group/sub relative" : ""}
                          >
                            <a
                              href={item.href}
                              className="flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-[#1A1A1A]/85 transition-colors hover:bg-[#FBD511]/25 hover:text-[#1A1A1A]"
                            >
                              <span>{item.label}</span>
                              {item.children && (
                                <svg
                                  className="h-3.5 w-3.5 text-[#1A1A1A]/50 transition-transform duration-150 group-hover/sub:translate-x-0.5 group-hover/sub:text-[#1A1A1A]"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  aria-hidden="true"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                </svg>
                              )}
                            </a>

                            {/* القائمة الجانبية الفرعية عند Hover على Face أو Eye */}
                            {item.children && (
                              <div className="invisible pointer-events-none absolute left-full top-0 z-50 w-44 pl-1 opacity-0 transition-all duration-150 group-hover/sub:visible group-hover/sub:pointer-events-auto group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:pointer-events-auto group-focus-within/sub:opacity-100">
                                <ul className="rounded-xl border border-[#1A1A1A]/10 bg-white py-1.5 shadow-xl">
                                  {item.children.map((child) => (
                                    <li key={child.label}>
                                      <a
                                        href={child.href}
                                        className="block px-3.5 py-1.5 text-xs font-medium text-[#1A1A1A]/85 transition-colors hover:bg-[#FBD511]/25 hover:text-[#1A1A1A]"
                                      >
                                        {child.label}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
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
                {link.submenu ? (
                  <div>
                    <div className="flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#FBD511]/25 sm:px-4 sm:text-base">
                      <a
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex-1"
                      >
                        {link.label}
                      </a>
                      <button
                        type="button"
                        onClick={() => setIsMobileMakeupOpen((prev) => !prev)}
                        aria-expanded={isMobileMakeupOpen}
                        aria-label="Toggle Makeup options"
                        className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1A1A1A] hover:bg-[#FBD511]/40"
                      >
                        <svg
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isMobileMakeupOpen ? "rotate-180" : ""
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                      </button>
                    </div>

                    {isMobileMakeupOpen && (
                      <div className="mt-1 space-y-0.5 rounded-xl border border-[#1A1A1A]/10 bg-white p-2 pl-3">
                        {link.submenu.map((item) =>
                          item.children ? (
                            <div key={item.label}>
                              <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#FBD511]/20">
                                <a
                                  href={item.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="flex-1"
                                >
                                  {item.label}
                                </a>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenMobileSubItem((prev) =>
                                      prev === item.label ? null : item.label
                                    )
                                  }
                                  aria-expanded={openMobileSubItem === item.label}
                                  aria-label={`Toggle ${item.label} options`}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#FBD511]/40"
                                >
                                  <svg
                                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                      openMobileSubItem === item.label ? "rotate-180" : ""
                                    }`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    aria-hidden="true"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                  </svg>
                                </button>
                              </div>

                              {openMobileSubItem === item.label && (
                                <div className="mt-0.5 flex flex-col gap-0.5 border-l-2 border-[#FBD511] pl-3 ml-2.5 py-1">
                                  {item.children.map((child) => (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className="rounded-lg px-2 py-1 text-xs font-medium text-[#1A1A1A]/80 hover:bg-[#FBD511]/25"
                                    >
                                      {child.label}
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <a
                              key={item.label}
                              href={item.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#1A1A1A]/90 hover:bg-[#FBD511]/25"
                            >
                              {item.label}
                            </a>
                          )
                        )}
                      </div>
                    )}
                  </div>
                ) : (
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
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}