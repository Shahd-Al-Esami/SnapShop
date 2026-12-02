import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { StarRating } from "./StarRating.jsx";
function ReviewCard({ review }) {
  return <article className="group flex h-full flex-col rounded-3xl border border-primary-foreground/10 bg-primary-foreground/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-primary-foreground/[0.07]">
      <div className="flex items-center gap-3">
        <img
    src={review.productImage}
    alt={review.product}
    loading="lazy"
    className="h-11 w-11 shrink-0 rounded-2xl border border-primary-foreground/10 object-cover"
  />
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-gold/80">{review.tag}</p>
          <p className="truncate text-sm font-medium text-primary-foreground">{review.product}</p>
        </div>
        <span className="shrink-0 text-xs text-primary-foreground/50">{review.date}</span>
      </div>

      <StarRating value={review.rating} size={14} className="mt-5 text-gold" />
      <p className="mt-3 grow text-[15px] leading-7 text-primary-foreground/85">{review.text}</p>

      <div className="mt-6 flex items-center gap-3 border-t border-primary-foreground/10 pt-4">
        <img
    src={review.avatar}
    alt={`Photo of ${review.name}`}
    loading="lazy"
    className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-gold/40"
  />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-sm font-semibold text-primary-foreground">{review.name}</h3>
            {review.verified && <BadgeCheck className="h-4 w-4 shrink-0 text-gold" aria-label="Verified buyer" />}
          </div>
          <p className="truncate text-xs text-primary-foreground/50">{review.handle}</p>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-primary-foreground/30 transition-colors group-hover:text-gold" aria-hidden />
      </div>
    </article>;
}
export {
  ReviewCard
};
