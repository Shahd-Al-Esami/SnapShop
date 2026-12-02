import { Star } from "lucide-react";
const cn = (...c) => c.filter(Boolean).join(" ");
function StarRating({ value, size = 16, className, emptyClass = "text-current opacity-25" }) {
  return <div className={cn("flex items-center gap-0.5", className)} aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} width={size} height={size} className={i <= Math.round(value) ? "fill-current" : cn("fill-transparent", emptyClass)} />)}
    </div>;
}
export {
  StarRating
};
