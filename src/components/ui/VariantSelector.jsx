// src/components/ui/VariantSelector.jsx
export default function VariantSelector({
  variants = [],
  variantType = "shade",
  selectedVariant,
  onSelect,
  compact = false, // true داخل البطاقة، false داخل QuickView
}) {
  if (!variants || variants.length === 0) return null;

  return (
    <div className={compact ? "mt-2" : "mt-4"}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B6B6B]">
          {variantType === "shade" ? "Shade:" : "Size:"}{" "}
          <strong className="font-extrabold text-[#1A1A1A]">
            {selectedVariant?.label}
          </strong>
        </span>
      </div>

      {/* عرض دوائر الألوان للمكياج أو كبسولات الحجم للعطور */}
      {variantType === "shade" ? (
        <div
          role="radiogroup"
          aria-label="Choose shade"
          className="mt-2 flex flex-wrap items-center gap-2"
        >
          {variants.map((variant) => {
            const isSelected = selectedVariant?.id === variant.id;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={variant.label}
                title={variant.label}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(variant);
                }}
                className={`relative rounded-full transition-transform duration-150 focus:outline-none ${
                  compact ? "h-5 w-5" : "h-7 w-7"
                } ${
                  isSelected
                    ? "scale-110 ring-2 ring-[#1A1A1A] ring-offset-2 ring-offset-white"
                    : "ring-1 ring-[#1A1A1A]/20 hover:scale-105"
                }`}
                style={{ backgroundColor: variant.hex || "#B84A68" }}
              />
            );
          })}
        </div>
      ) : (
        <div
          role="radiogroup"
          aria-label="Choose size"
          className="mt-2 flex flex-wrap items-center gap-1.5"
        >
          {variants.map((variant) => {
            const isSelected = selectedVariant?.id === variant.id;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(variant);
                }}
                className={`rounded-full border font-bold transition-colors focus:outline-none ${
                  compact
                    ? "px-2.5 py-0.5 text-[10px]"
                    : "px-3.5 py-1.5 text-xs"
                } ${
                  isSelected
                    ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#FBD511]"
                    : "border-[#1A1A1A]/15 bg-[#FAF8F5] text-[#1A1A1A] hover:border-[#1A1A1A]"
                }`}
              >
                {variant.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}