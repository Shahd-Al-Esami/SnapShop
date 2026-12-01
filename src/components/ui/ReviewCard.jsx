// src/components/ui/ReviewCard.jsx
import StarRating from "./StarRating";

export default function ReviewCard({ review }) {
  const {
    customerName,
    city,
    rating,
    verifiedOrder,
    purchasedTag,
    deliveryNote,
    comment,
  } = review;

  return (
    <article className="flex h-full flex-col justify-between rounded-3xl border border-[#1A1A1A]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A1A1A]/25 hover:shadow-md sm:p-6">
      <div>
        {/* الصف العلوي: النجوم وشارة التوثيق */}
        <div className="flex items-center justify-between gap-2">
          <StarRating rating={rating} />
          {verifiedOrder && (
            <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B84A68] ring-1 ring-[#B84A68]/20">
              Verified Buyer
            </span>
          )}
        </div>

        {/* نص التقييم */}
        <p className="mt-4 font-serif text-sm leading-relaxed text-[#1A1A1A] sm:text-base">
          &ldquo;{comment}&rdquo;
        </p>
      </div>

      {/* الجزء السفلي: اسم العميل والمدينة والتصنيف */}
      <div className="mt-6 border-t border-[#1A1A1A]/8 pt-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-[#1A1A1A]">{customerName}</p>
            <p className="text-xs text-[#6B6B6B]">
              {city}, Lebanon
              {deliveryNote ? ` • ${deliveryNote}` : ""}
            </p>
          </div>

          {purchasedTag && (
            <span className="rounded-full bg-[#1A1A1A] px-3 py-1 text-[10px] font-bold tracking-wide text-[#FBD511]">
              {purchasedTag}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}