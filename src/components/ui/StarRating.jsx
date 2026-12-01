// src/components/ui/StarRating.jsx
const StarIcon = ({ filled }) => (
  <svg
    className={`h-4 w-4 ${
      filled ? "text-[#FBD511]" : "text-[#1A1A1A]/15"
    }`}
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 00-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
  </svg>
);

export default function StarRating({ rating = 5, maxStars = 5 }) {
  const safeRating = Math.max(0, Math.min(maxStars, Math.round(rating)));

  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${safeRating} out of ${maxStars} stars`}
    >
      {Array.from({ length: maxStars }, (_, idx) => (
        <StarIcon key={idx} filled={idx < safeRating} />
      ))}
    </div>
  );
}