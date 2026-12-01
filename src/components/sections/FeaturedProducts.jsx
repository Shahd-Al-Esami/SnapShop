import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import ProductCard from "../ui/ProductCard";
import Button from "../ui/Button";
import QuickViewModal from "../ui/QuickViewModal";
import { PRODUCTS, PRODUCT_TABS } from "../constants/products";

export default function FeaturedProducts({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState("bestsellers");
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState(null);

  const visibleProducts = PRODUCTS.filter(
    (product) => product.tab === activeTab
  );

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

        {/* شريط التبويبات (Tabs) باللون الأصفر */}
        <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
          <div
            role="tablist"
            aria-label="Product collections"
            className="inline-flex flex-wrap gap-2 rounded-full p-1.5"
          >
            {PRODUCT_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <Button
                  key={tab.id}
                  type="button"
                  role="tab"
                  size="sm"
                  variant="ghost"
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={
                    isSelected
                      ? "!rounded-full !bg-[#FBD511] !font-extrabold !text-[#1A1A1A] shadow-sm hover:!bg-[#FBD511]"
                      : "!rounded-full !bg-[#f8f6f1] !text-[#5C4D00] hover:!bg-[#FBD511]/30 hover:!text-[#1A1A1A]"
                  }
                >
                  {tab.label}
                </Button>
              );
            })}
          </div>

          <span className="hidden text-xs font-medium text-[#6B6B6B] sm:inline">
            Showing {visibleProducts.length} essentials
          </span>
        </div>

        {/* شبكة المنتجات المتجاوبة */}
        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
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