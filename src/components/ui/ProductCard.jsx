// src/components/ui/ProductCard.jsx
import Button from "./Button";

const BagIcon = () => (
  <svg
    className="h-4 w-4 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
    />
  </svg>
);

const SparkIcon = () => (
  <svg
    className="h-3 w-3 shrink-0"
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M10 1.5l2.1 5.4 5.9.5-4.5 3.8 1.4 5.8L10 13.9 5.1 17l1.4-5.8L2 7.4l5.9-.5L10 1.5z" />
  </svg>
);

export default function ProductCard({
  product,
  onAddToCart,
  onQuickView,
}) {
  const {
    brand,
    name,
    price,
    originalPrice,
    image,
    href,
    variants,
  } = product;

  const hasMultipleOptions = Array.isArray(variants) && variants.length > 1;

  const hasDiscount =
    typeof originalPrice === "number" && originalPrice > price;
  const savedAmount = hasDiscount ? originalPrice - price : 0;
  const formattedSaved =
    savedAmount % 1 === 0 ? savedAmount : savedAmount.toFixed(2);

  const handleActionClick = () => {
    if (hasMultipleOptions && onQuickView) {
      onQuickView(product);
    } else {
      onAddToCart?.(product);
    }
  };

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        hasDiscount
          ? "border-[#B84A68]/35 ring-1 ring-[#B84A68]/10 hover:border-[#B84A68]"
          : "border-[#1A1A1A]/10 hover:border-[#1A1A1A]/25"
      }`}
    >
      {/* حاوية الصورة بنسبة 4:5 */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4F1EC]">
        <a
          href={href}
          onClick={(e) => {
            if (onQuickView) {
              e.preventDefault();
              onQuickView(product);
            }
          }}
          aria-label={`${brand} - ${name}`}
          className="block h-full w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FBD511]"
        >
          <img
            src={image}
            alt={`${brand} ${name}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </a>

        {/* شارة خصم واحدة فقط باللون الوردي اللميع وتعرض مقدار التوفير */}
        {hasDiscount && (
          <div className="pointer-events-none absolute left-3 top-3">
            <span className="sale-shimmer-effect inline-flex items-center gap-1 rounded-full bg-[#B84A68] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md sm:text-[11px]">
              <SparkIcon />
              <span className="relative z-10">Save ${formattedSaved}</span>
            </span>
          </div>
        )}

        {/* زر الإجراء: يفتح النافذة إذا كان هناك خيارات متعددة، أو يضيف للسلة فوراً */}
        <div className="quick-add-wiggle absolute inset-x-3 bottom-3 z-20 flex items-center justify-center gap-2 transition-all duration-200 sm:translate-y-2 lg:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100">
          <Button
            type="button"
            size="sm"
            variant="dark"
            onClick={handleActionClick}
            className="flex-1 !rounded-full !bg-[#1A1A1A]/95 !text-white backdrop-blur-sm hover:!bg-[#FBD511] hover:!text-[#1A1A1A] focus-visible:!ring-2 focus-visible:!ring-[#FBD511]"
          >
            {hasMultipleOptions ? "SELECT OPTIONS" : "ADD TO BAG"}
          </Button>

          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FBD511] text-[#1A1A1A] shadow-sm"
          >
            <BagIcon />
          </span>
        </div>
      </div>

      {/* تفاصيل المنتج */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B84A68] sm:text-xs">
            {brand}
          </p>

          <h3 className="mt-1 line-clamp-2 font-serif text-sm leading-snug text-[#1A1A1A] sm:text-base">
            <a
              href={href}
              onClick={(e) => {
                if (onQuickView) {
                  e.preventDefault();
                  onQuickView(product);
                }
              }}
              className="transition-colors hover:text-[#B84A68] focus:outline-none"
            >
              {name}
            </a>
          </h3>
        </div>

        {/* منطقة السعر والخصم */}
        {hasDiscount ? (
          <div className="mt-3.5 rounded-xl border border-[#B84A68]/20 bg-[#FAF8F5] px-3 py-2">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-black text-[#B84A68] sm:text-lg">
                ${price.toFixed(2)}
              </span>
              <span className="text-xs font-semibold text-[#8C8C8C] line-through">
                ${originalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-3.5 border-t border-[#1A1A1A]/6 pt-2.5">
            <span className="text-base font-black text-[#1A1A1A] sm:text-lg">
              ${price.toFixed(2)}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}