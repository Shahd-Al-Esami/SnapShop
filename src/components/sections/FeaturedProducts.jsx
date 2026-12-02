import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";
import Button from "../ui/Button";
import QuickViewModal from "../ui/QuickViewModal";
import { PRODUCTS } from "../constants/products";

const COLLECTION_TABS = [
  { id: "bestsellers", label: "Best Sellers" },
  { id: "new-arrivals", label: "New Arrivals" },
];

const CATEGORY_TABS = [
  { id: "makeup", label: "Makeup" },
  { id: "haircare", label: "Haircare" },
  { id: "skincare", label: "Skincare" },
  { id: "perfume", label: "Perfume" },
];

export default function FeaturedProducts({ onAddToCart }) {
  const [selectedCollection, setSelectedCollection] = useState("bestsellers");
  const [selectedCategory, setSelectedCategory] = useState("makeup");
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState(null);

  const visibleProducts = PRODUCTS.filter((product) => {
    const productCategory = String(product.category || "").toLowerCase();
    const matchesCategory = productCategory === selectedCategory;
    const matchesCollection = product.tab === selectedCollection;

    return matchesCategory && matchesCollection;
  });

  const handleAddFromQuickView = (itemWithVariant) => {
    onAddToCart?.(itemWithVariant);
    setActiveQuickViewProduct(null);
  };

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-heading"
      className="w-full bg-[#ffffff] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <SectionHeading
          id="featured-products-heading"
          eyebrow="Curated Picks"
          title="Trending & New"
          description="Our most-loved icons alongside fresh drops from global beauty houses."
          actionLabel="See More"
          actionHref="#all-products"
        />

        {/* شريط التبويبات: اليسار (Best Sellers / New Arrivals) واليمين (Makeup / Haircare / Skincare / Perfume) */}
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 lg:flex-row lg:items-center lg:justify-between">
          {/* جهة اليسار: Best Sellers & New Arrivals */}
          <div
            role="tablist"
            aria-label="Collection filter"
            className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-[#1A1A1A]/10 bg-[#FAF8F5] p-1.5"
          >
            {COLLECTION_TABS.map((col) => {
              const isSelected = selectedCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCollection(col.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors sm:text-sm ${
                    isSelected
                      ? "bg-[#1A1A1A] text-[#FBD511] shadow-xs"
                      : "text-[#4A4A4A] hover:text-[#1A1A1A]"
                  }`}
                >
                  {col.label}
                </button>
              );
            })}
          </div>

          {/* جهة اليمين: الأقسام (Makeup, Haircare, Skincare, Perfume) */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="inline-flex flex-wrap items-center gap-2 lg:justify-end"
          >
            {CATEGORY_TABS.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <Button
                  key={cat.id}
                  type="button"
                  role="tab"
                  size="sm"
                  variant="ghost"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={
                    isSelected
                      ? "!rounded-full !bg-[#FBD511] !font-extrabold !text-[#1A1A1A] shadow-sm hover:!bg-[#FBD511]"
                      : "!rounded-full !bg-[#f8f6f1] !text-[#5C4D00] hover:!bg-[#FBD511]/30 hover:!text-[#1A1A1A]"
                  }
                >
                  {cat.label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* شبكة المنتجات المتجاوبة */}
        {visibleProducts.length > 0 ? (
          <div
            role="tabpanel"
            className="grid grid-cols-1 gap-3.5 min-[640px]:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6"
          >
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onQuickView={setActiveQuickViewProduct}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#FAF8F5] py-10 text-center">
            <p className="text-sm font-medium text-[#1A1A1A]">
              No products available in this selection yet.
            </p>
          </div>
        )}
      </div>

      {/* نافذة المعاينة السريعة لاختيار الدرجة أو الحجم */}
      <QuickViewModal
        product={activeQuickViewProduct}
        onClose={() => setActiveQuickViewProduct(null)}
        onAddToCart={handleAddFromQuickView}
      />
    </section>
  );
}