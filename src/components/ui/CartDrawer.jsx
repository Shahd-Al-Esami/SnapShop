import { useEffect } from "react";
import { useSmoothOverlay } from "../../hooks/useSmoothOverlay";
import Button from "./Button";

const FREE_DELIVERY_THRESHOLD = 75;

export function getCartItemKey(item) {
  const variantKey = item?.selectedVariant?.id || item?.variantId || "default";
  return `${item.id}::${variantKey}`;
}

export default function CartDrawer({
  isOpen,
  items = [],
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  const { shouldRender, isVisible } = useSmoothOverlay(isOpen, 320);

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

  if (!shouldRender) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const remainingForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - subtotal
  );
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/60 backdrop-blur-xs transition-opacity duration-300 ease-in-out ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex h-full w-full max-w-md flex-col justify-between border-l border-[#1A1A1A]/10 bg-[#FAF8F5] shadow-2xl transition-transform duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isVisible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* رأس السلة وشريط التوصيل المجاني */}
        <div>
          <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 bg-white px-5 py-4">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif text-lg font-bold text-[#1A1A1A]">
                Your Bag
              </h2>
              <span className="rounded-full bg-[#FBD511] px-2.5 py-0.5 text-xs font-extrabold text-[#1A1A1A]">
                {items.reduce((acc, item) => acc + (item.quantity || 1), 0)}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A1A1A]/10 text-sm font-bold text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-[#FBD511]"
            >
              ✕
            </button>
          </div>

          {items.length > 0 && (
            <div className="border-b border-[#1A1A1A]/10 bg-[#FAF8F5] px-5 py-3">
              <p className="text-xs font-semibold text-[#1A1A1A]">
                {remainingForFreeDelivery === 0 ? (
                  <span className="font-extrabold text-[#B84A68]">
                    ✓ You unlocked FREE delivery across Lebanon!
                  </span>
                ) : (
                  <>
                    Add{" "}
                    <span className="font-extrabold text-[#B84A68]">
                      ${remainingForFreeDelivery.toFixed(2)}
                    </span>{" "}
                    more for free Lebanon delivery
                  </>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1A1A1A]/10">
                <div
                  className="h-full rounded-full bg-[#B84A68] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* قائمة المنتجات داخل السلة */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-serif text-lg font-bold text-[#1A1A1A]">
                Your bag is currently empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#6B6B6B]">
                Explore trending makeup, skincare, and fragrances with Cash on
                Delivery across Lebanon.
              </p>
              <Button
                type="button"
                size="sm"
                onClick={onClose}
                className="mt-5 !rounded-full !bg-[#1A1A1A] !px-5 !text-xs !font-bold !text-white hover:!bg-[#FBD511] hover:!text-[#1A1A1A]"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => {
                const key = getCartItemKey(item);
                const qty = item.quantity || 1;
                const variantLabel =
                  item.selectedVariant?.label || item.variantLabel || null;

                return (
                  <li
                    key={key}
                    className="flex gap-3.5 rounded-2xl border border-[#1A1A1A]/10 bg-white p-3 shadow-2xs"
                  >
                    <img
                      src={item.selectedVariant?.image || item.image}
                      alt={item.name}
                      className="h-20 w-16 shrink-0 rounded-xl bg-[#F4F1EC] object-cover"
                    />

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#B84A68]">
                            {item.brand}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemoveItem?.(key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-xs font-bold text-[#8C8C8C] transition-colors hover:text-[#B84A68]"
                          >
                            Remove
                          </button>
                        </div>

                        <h3 className="truncate font-serif text-sm font-bold text-[#1A1A1A]">
                          {item.name}
                        </h3>

                        {variantLabel && (
                          <p className="mt-0.5 text-xs font-medium text-[#6B6B6B]">
                            Option: {variantLabel}
                          </p>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        {/* التحكم بالكمية */}
                        <div className="inline-flex h-7 items-center rounded-full border border-[#1A1A1A]/15 bg-[#FAF8F5] px-1.5">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => onUpdateQuantity?.(key, qty - 1)}
                            className="h-5 w-5 rounded-full text-xs font-bold text-[#1A1A1A] hover:bg-white"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-extrabold text-[#1A1A1A]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => onUpdateQuantity?.(key, qty + 1)}
                            className="h-5 w-5 rounded-full text-xs font-bold text-[#1A1A1A] hover:bg-white"
                          >
                            +
                          </button>
                        </div>

                        {/* السعر الإجمالي للعنصر */}
                        <span className="text-sm font-black text-[#1A1A1A]">
                          ${(Number(item.price || 0) * qty).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* تذييل السلة والمجموع بالدولار */}
        {items.length > 0 && (
          <div className="border-t border-[#1A1A1A]/10 bg-white px-5 pt-4 pb-7 sm:pb-6">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#6B6B6B]">
                Subtotal (USD $)
              </span>
              <span className="text-lg font-black text-[#1A1A1A]">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <p className="mt-1.5 text-[11px] font-medium text-[#6B6B6B]">
              2–5 days delivery across Lebanon • Cash on Delivery (COD)
            </p>

            <Button
              type="button"
              size="md"
              onClick={() => onCheckout?.(items, subtotal)}
              className="mt-3.5 mb-1 w-full !rounded-full !bg-[#1A1A1A] !py-3 !text-xs !font-extrabold uppercase tracking-wider !text-white hover:!bg-[#FBD511] hover:!text-[#1A1A1A]"
            >
              Proceed to Checkout • ${subtotal.toFixed(2)}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}