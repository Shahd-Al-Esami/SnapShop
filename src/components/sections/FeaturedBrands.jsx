// src/components/sections/FeaturedBrands.jsx
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { FEATURED_BRANDS } from "../constants/Brands";
import BrandCard from "../ui/BrandCard";
import BrandRow from "../ui/BrandRow";
import Button from "../ui/Button";

export default function FeaturedBrands() {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();
  const isGridMode = showAll || normalizedQuery.length > 0;

  const filteredBrands = useMemo(
    () =>
      FEATURED_BRANDS.filter((brand) =>
        [brand.name, brand.origin, brand.tag].some((field) =>
          String(field || "").toLowerCase().includes(normalizedQuery)
        )
      ),
    [normalizedQuery]
  );

  const reversedBrands = useMemo(() => [...FEATURED_BRANDS].reverse(), []);

  return (
    <section
      id="featured-brands"
      aria-labelledby="brands-heading"
      className="relative overflow-hidden bg-[#1A1A1A] py-16 text-[#FAF8F5] md:py-24"
    >
      <style>{`@keyframes brand-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-[#FBD511]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-8">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FBD511]">
              Global houses
            </p>
            <h2
              id="brands-heading"
              className="mt-3 flex flex-wrap items-baseline gap-x-3 text-2xl font-medium tracking-tight sm:text-4xl md:text-5xl"
            >
              <span className="font-serif text-5xl font-normal text-[#FBD511] sm:text-6xl md:text-8xl">
                250+
              </span>
              <span>
                authentic{" "}
                <span className="font-serif font-normal italic">brands</span>
              </span>
            </h2>
            <p className="mt-3 max-w-md text-sm font-normal text-[#FAF8F5]/60 sm:text-base">
              Handpicked icons from the world&apos;s most loved beauty houses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
            <label className="group relative flex h-11 min-w-[200px] flex-1 items-center rounded-full border border-[#FAF8F5]/15 bg-[#FAF8F5]/5 backdrop-blur-md transition-all focus-within:border-[#FBD511] sm:h-12 md:w-56 md:flex-initial md:focus-within:w-80">
              <Search className="ml-4 h-4 w-4 shrink-0 text-[#FAF8F5]/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brands..."
                aria-label="Search featured brands"
                className="h-full w-full min-w-0 bg-transparent px-3 text-xs text-[#FAF8F5] placeholder:text-[#FAF8F5]/40 outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="mr-2 grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors hover:bg-[#FAF8F5]/10"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>

            <Button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-pressed={showAll}
              className="primary inline-flex h-11 shrink-0 items-center gap-2 !rounded-full px-5 text-xs font-medium transition-colors sm:h-12 sm:text-sm"
            >
              <span>{showAll ? "Slider" : "View all"}</span>
            </Button>
          </div>
        </div>
      </div>

      {isGridMode ? (
        <div className="relative mx-auto mt-12 max-w-7xl px-4 sm:mt-14 sm:px-6 lg:px-8">
          {normalizedQuery && (
            <p className="mb-4 text-xs text-[#FAF8F5]/60 sm:text-sm">
              Found{" "}
              <span className="font-medium text-[#FBD511]">
                {filteredBrands.length}
              </span>{" "}
              {filteredBrands.length === 1 ? "brand" : "brands"}
            </p>
          )}

          {filteredBrands.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {filteredBrands.map((brand, index) => (
                <BrandCard
                  key={brand.name}
                  brand={brand}
                  query={normalizedQuery}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-[#FAF8F5]/20 p-10 text-center sm:p-12">
              <p className="text-sm text-[#FAF8F5]/70">
                No brand found for &ldquo;{query.trim()}&rdquo;
              </p>
              <Button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 !rounded-full !bg-[#FBD511] px-5 py-2 text-xs font-medium !text-[#1A1A1A] hover:!bg-[#e8c30c] sm:text-sm"
              >
                Reset search
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="relative mt-14 flex flex-col gap-6 sm:mt-16">
          <BrandRow items={FEATURED_BRANDS} />
          <BrandRow items={reversedBrands} reverse />
        </div>
      )}
    </section>
  );
}