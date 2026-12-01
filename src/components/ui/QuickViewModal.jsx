import { useEffect, useState } from "react";
import { useSmoothOverlay } from "../../hooks/useSmoothOverlay";
import Button from "./Button";
import VariantSelector from "./VariantSelector";

export default function QuickViewModal({
  product,
  initialVariant = null,
  onClose,
  onAddToCart,
}) {
  const isOpen = Boolean(product);
  const { shouldRender, isVisible } = useSmoothOverlay(isOpen, 300);

  const [cachedProduct, setCachedProduct] = useState(product);
  const [selectedVariant, setSelectedVariant] = useState(
    initialVariant || product?.variants?.[0] || null
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setCachedProduct(product);
      setSelectedVariant(initialVariant || product.variants?.[0] || null);
      setQuantity(1);
    }
  }, [product, initialVariant]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!shouldRender || !cachedProduct) return null;

  const activePrice = selectedVariant?.price ?? cachedProduct.price;
  const activeOriginalPrice =
    selectedVariant?.originalPrice ?? cachedProduct.originalPrice;
  const activeImage = selectedVariant?.image || cachedProduct.image;
  const hasDiscount =
    typeof activeOriginalPrice === "number" && activeOriginalPrice > activePrice;
  const discountPercent = hasDiscount
    ? Math.round(((activeOriginalPrice - activePrice) / activeOriginalPrice) * 100)
    : 0;

  const handleAdd = () => {
    onAddToCart?.({
      ...cachedProduct,
      selectedVariant,
      price: activePrice,
      originalPrice: activeOriginalPrice,
      image: activeImage,
      quantity,
    });
    onClose?.();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/60 p-3 backdrop-blur-xs transition-opacity duration-300 ease-in-out sm:p-6 ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#1A1A1A]/10 bg-[#FAF8F5] shadow-2xl transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isVisible
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-95 translate-y-2.5 opacity-0"
        }`}
      >
        {/* نفس محتوى النافذة دون تغيير */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A]/10 bg-white text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-[#FBD511]"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="relative aspect-[4/4] bg-white md:col-span-6 md:aspect-auto">
            <img
              src={activeImage}
              alt={`${cachedProduct.brand} ${cachedProduct.name}`}
              className="h-full w-full object-cover object-center"
            />
            {hasDiscount && (
              <span className="absolute left-4 top-4 rounded-full bg-[#B84A68] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow">
                -{discountPercent}% OFF
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B84A68]">
                {cachedProduct.brand}
              </p>
              <h2
                id="quick-view-title"
                className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl"
              >
                {cachedProduct.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span
                  className={`text-xl font-black ${
                    hasDiscount ? "text-[#B84A68]" : "text-[#1A1A1A]"
                  }`}
                >
                  ${activePrice.toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-sm font-medium text-[#8C8C8C] line-through">
                    ${activeOriginalPrice.toFixed(2)}
                  </span>
                )}
                <span className="rounded-full bg-[#FBD511] px-2 py-0.5 text-[10px] font-extrabold text-[#1A1A1A]">
                  USD ($)
                </span>
              </div>

              {cachedProduct.description && (
                <p className="mt-3 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                  {cachedProduct.description}
                </p>
              )}

              <VariantSelector
                variants={cachedProduct.variants}
                variantType={cachedProduct.variantType}
                selectedVariant={selectedVariant}
                onSelect={setSelectedVariant}
                compact={false}
              />
            </div>

            <div className="mt-6 border-t border-[#1A1A1A]/10 pt-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-11 items-center rounded-full border border-[#1A1A1A]/15 bg-white px-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="h-8 w-8 rounded-full font-bold text-[#1A1A1A] hover:bg-[#FAF8F5]"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-extrabold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="h-8 w-8 rounded-full font-bold text-[#1A1A1A] hover:bg-[#FAF8F5]"
                  >
                    +
                  </button>
                </div>

                <Button
                  type="button"
                  size="md"
                  onClick={handleAdd}
                  className="h-11 flex-1 !rounded-full !bg-[#1A1A1A] !text-xs !font-extrabold !text-white hover:!bg-[#FBD511] hover:!text-[#1A1A1A]"
                >
                  ADD TO BAG • ${(activePrice * quantity).toFixed(2)}
                </Button>
              </div>

              <p className="mt-3 text-[11px] font-medium text-[#6B6B6B]">
                ✓ 100% Authentic • 2–5 Days Delivery in Lebanon • Cash on Delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}