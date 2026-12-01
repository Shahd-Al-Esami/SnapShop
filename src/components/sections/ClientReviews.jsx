// src/components/sections/ReviewsSection.jsx
import SectionHeading from "../ui/SectionHeading";
import ReviewCard from "../ui/ReviewCard";
import StarRating from "../ui/StarRating";
import { CUSTOMER_REVIEWS, REVIEWS_SUMMARY } from "../constants/reviews";

export default function ClientReviews() {
  return (
    <section
      id="customer-reviews"
      aria-labelledby="customer-reviews-heading"
      className="w-full bg-[#FAF8F5] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            id="customer-reviews-heading"
            eyebrow="Client Voices"
            title="Loved Across Lebanon"
            description="Real experiences from shoppers ordering authentic beauty in USD ($) with Cash on Delivery."
          />

          {/* ملخص التقييم العام */}
          <div className="inline-flex w-fit items-center gap-4 rounded-2xl border border-[#1A1A1A]/10 bg-white px-4 py-3 shadow-xs">
            <div className="border-r border-[#1A1A1A]/10 pr-4">
              <span className="font-serif text-2xl font-bold text-[#1A1A1A]">
                {REVIEWS_SUMMARY.averageRating}
              </span>
              <span className="ml-1 text-xs text-[#6B6B6B]">/ 5</span>
            </div>

            <div>
              <StarRating rating={5} />
              <p className="mt-1 text-[11px] font-semibold text-[#4A4A4A]">
                {REVIEWS_SUMMARY.totalReviews} reviews • {REVIEWS_SUMMARY.verifiedBadge}
              </p>
            </div>
          </div>
        </div>

        {/* شبكة البطاقات المقسّمة */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}