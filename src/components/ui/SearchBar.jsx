// src/components/ui/SearchBar.jsx
import { useEffect, useId, useMemo, useRef, useState } from "react";

const RECENT_SEARCH_KEY = "snapaholicshop_recent_searches_v1";

const TRENDING_SEARCHES = [
  { label: "Lip Tint", query: "Lip Tint", category: "Makeup" },
  { label: "Vitamin C Serum", query: "Vitamin C Serum", category: "Skincare" },
  { label: "Niche Perfume", query: "Niche Perfume", category: "Fragrance" },
  { label: "Hair Oil", query: "Hair Oil", category: "Haircare" },
  { label: "Bestsellers", query: "Bestsellers", category: "Trending" },
];

const QUICK_CATEGORIES = [
  { label: "Makeup", href: "#category-makeup" },
  { label: "Skincare", href: "#category-skincare" },
  { label: "Haircare", href: "#category-haircare" },
  { label: "Perfume", href: "#category-perfume" },
];

function loadRecentSearches() {
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCH_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function saveRecentSearches(list) {
  try {
    window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(list.slice(0, 5)));
  } catch {
    // تجاهل في حال تعذّر التخزين
  }
}

function HighlightMatch({ text = "", query = "" }) {
  const cleanQuery = query.trim();
  if (!cleanQuery || !text) return text;

  const escaped = cleanQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = String(text).split(new RegExp(`(${escaped})`, "ig"));

  return parts.map((part, i) =>
    part.toLowerCase() === cleanQuery.toLowerCase() ? (
      <mark
        key={i}
        className="rounded bg-[#FBD511]/55 px-0.5 font-bold text-[#1A1A1A]"
      >
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function SearchBar({
  autoFocus = false,
  items = [], // يدعم { id, title, name, brand, category, subtitle, image, price, href, query }
  onSearch,
  onSelectSuggestion,
  onClose,
  className = "",
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useState(() => loadRecentSearches());

  const listboxId = useId();
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const recordSearchTerm = (term) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [
        clean,
        ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase()),
      ].slice(0, 5);
      saveRecentSearches(next);
      return next;
    });
  };

  const removeRecentTerm = (termToRemove) => {
    setRecentSearches((prev) => {
      const next = prev.filter((item) => item !== termToRemove);
      saveRecentSearches(next);
      return next;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    saveRecentSearches([]);
  };

  const trimmed = query.trim();
  const q = trimmed.toLowerCase();

  const matches = useMemo(() => {
    if (!q) return [];
    if (items.length > 0) {
      return items
        .filter((item) => {
          const titleText = item.title || item.name || "";
          const haystack = `${titleText} ${item.brand || ""} ${item.category || ""} ${item.subtitle || ""}`.toLowerCase();
          return haystack.includes(q);
        })
        .slice(0, 6);
    }
    return TRENDING_SEARCHES.filter((s) =>
      `${s.label} ${s.category}`.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [q, items]);

  const handleCloseMenu = () => {
    setOpen(false);
    setActiveIndex(-1);
    onClose?.();
  };

  const triggerSearch = (value) => {
    const clean = value.trim();
    if (!clean) return;
    recordSearchTerm(clean);
    onSearch?.(clean);
    handleCloseMenu();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!trimmed) {
      inputRef.current?.focus();
      setOpen(true);
      return;
    }

    if (open && activeIndex >= 0 && matches[activeIndex]) {
      const chosen = matches[activeIndex];
      const chosenTitle = chosen.title || chosen.name || chosen.label || trimmed;
      const chosenQuery = chosen.query || chosenTitle;
      setQuery(chosenQuery);
      recordSearchTerm(chosenQuery);
      onSelectSuggestion?.(chosen);
      if (!onSelectSuggestion && chosen.href) {
        window.location.href = chosen.href;
      } else {
        onSearch?.(chosenQuery);
      }
      handleCloseMenu();
      return;
    }

    triggerSearch(trimmed);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      onClose?.();
      return;
    }

    if (!open || matches.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < matches.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : matches.length - 1));
    }
  };

  const handleClear = () => {
    setQuery("");
    setActiveIndex(-1);
    inputRef.current?.focus();
    setOpen(true);
  };

  return (
    <div ref={wrapRef} className={`relative min-w-0 w-full ${className}`}>
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex h-10 w-full min-w-0 items-center rounded-full border border-neutral-300 bg-white pl-2.5 pr-1 transition-colors focus-within:border-[#1A1A1A] focus-within:ring-2 focus-within:ring-[#FBD511] sm:h-11 sm:pl-3.5"
      >
        <svg
          className="hidden h-4 w-4 shrink-0 text-[#1A1A1A]/55 min-[360px]:block sm:h-5 sm:w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search makeup, skincare, perfume..."
          aria-label="Search products and categories"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent px-1.5 text-xs text-[#1A1A1A] placeholder-neutral-500 focus:outline-none min-[360px]:px-2 sm:px-2.5 sm:text-sm"
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search query"
            className="mr-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-[#1A1A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A] sm:mr-1 sm:h-7 sm:w-7"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}

        <button
          type="submit"
          className="h-8 shrink-0 rounded-full bg-[#FBD511] px-2.5 text-xs font-semibold text-[#1A1A1A] transition-colors hover:bg-[#E2C00F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A] sm:h-9 sm:px-4 sm:text-sm"
        >
          Search
        </button>
      </form>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute inset-x-0 top-full z-50 mt-1.5 max-h-[65vh] w-full overflow-y-auto rounded-2xl border border-[#1A1A1A]/10 bg-white shadow-xl"
        >
          {q ? (
            matches.length > 0 ? (
              <ul className="divide-y divide-[#1A1A1A]/5 py-1">
                {matches.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const title = item.title || item.name || item.label;
                  const valueToSearch = item.query || title;
                  const numericPrice = Number(item.price);

                  return (
                    <li
                      key={item.id || item.href || `${title}-${idx}`}
                      role="option"
                      aria-selected={isActive}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          setQuery(valueToSearch);
                          recordSearchTerm(valueToSearch);
                          onSelectSuggestion?.(item);
                          triggerSearch(valueToSearch);
                        }}
                        className={`flex min-h-11 w-full items-center justify-between gap-2.5 px-3.5 py-2 text-left text-xs text-[#1A1A1A] transition-colors sm:px-4 sm:text-sm ${
                          isActive ? "bg-[#FBD511]/35" : "hover:bg-[#FBD511]/20"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={title}
                              className="h-10 w-9 shrink-0 rounded-lg bg-[#FAF8F5] object-cover"
                            />
                          )}

                          <div className="min-w-0">
                            {item.brand && (
                              <p className="truncate text-[10px] font-extrabold uppercase tracking-wider text-[#B84A68]">
                                <HighlightMatch text={item.brand} query={trimmed} />
                              </p>
                            )}
                            <p className="truncate font-medium text-[#1A1A1A]">
                              <HighlightMatch text={title} query={trimmed} />
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {!Number.isNaN(numericPrice) && numericPrice > 0 && (
                            <span className="text-xs font-black text-[#1A1A1A]">
                              ${numericPrice.toFixed(2)}
                            </span>
                          )}
                          {item.category && (
                            <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-medium text-[#B84A68]">
                              <HighlightMatch text={item.category} query={trimmed} />
                            </span>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-3 text-xs text-neutral-600 sm:px-4 sm:text-sm">
                <span className="min-w-0 break-words">
                  No quick matches for &laquo;{trimmed}&raquo;. Search across the full catalog.
                </span>
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#1A1A1A] px-3 py-1 text-xs font-semibold text-[#FBD511] hover:bg-neutral-800"
                >
                  Search all
                </button>
              </div>
            )
          ) : (
            <div className="space-y-3.5 p-3 sm:p-4">
              {recentSearches.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-xs font-medium text-neutral-500">
                      Recent searches
                    </p>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-[11px] font-semibold text-[#B84A68] hover:underline"
                    >
                      Clear all
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {recentSearches.map((term) => (
                      <div
                        key={term}
                        className="inline-flex min-h-8 items-center rounded-full border border-[#1A1A1A]/15 bg-[#FAF8F5] pl-2.5 pr-1 text-xs text-[#1A1A1A] sm:min-h-9"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(term);
                            triggerSearch(term);
                          }}
                          className="pr-1.5 font-medium hover:text-[#B84A68]"
                        >
                          {term}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeRecentTerm(term)}
                          aria-label={`Remove ${term} from recent searches`}
                          className="flex h-5 w-5 items-center justify-center rounded-full text-[11px] text-neutral-400 hover:bg-neutral-200 hover:text-[#1A1A1A]"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="mb-2 text-xs font-medium text-neutral-500">
                  Trending searches
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {TRENDING_SEARCHES.map((trend) => (
                    <button
                      key={trend.label}
                      type="button"
                      onClick={() => {
                        setQuery(trend.query);
                        triggerSearch(trend.query);
                      }}
                      className="inline-flex min-h-8 items-center rounded-full border border-neutral-300 px-2.5 text-xs text-[#1A1A1A] transition-colors hover:border-[#FBD511] hover:bg-[#FBD511]/25 sm:min-h-9 sm:px-3 sm:text-sm"
                    >
                      {trend.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* اختصارات سريعة للتصنيفات الأساسية */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1A1A1A]/10 bg-[#FAF8F5] px-3.5 py-2.5 text-xs sm:px-4">
            <span className="font-semibold text-[#1A1A1A]">Browse collections:</span>
            <div className="flex flex-wrap items-center gap-3">
              {QUICK_CATEGORIES.map((cat) => (
                <a
                  key={cat.label}
                  href={cat.href}
                  onClick={handleCloseMenu}
                  className="font-medium text-[#4A4A4A] underline-offset-4 hover:text-[#1A1A1A] hover:underline"
                >
                  {cat.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}