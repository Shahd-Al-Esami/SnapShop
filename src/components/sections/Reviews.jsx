// src/components/sections/Reviews.jsx
import { useState } from "react";
import { Sparkles, X, Star, CheckCircle2 } from "lucide-react";
import { StarRating } from "../ui/StarRating.jsx";
import Button from "../ui/Button.jsx";
import { reviews as initialReviews } from "../constants/reviews.js";
import heroSrc from "../../assets/hero-model.jpg";

function ShimmerBar({ className = "" }) {
  return (
    <div
      className={
        "relative overflow-hidden bg-[#1A1A1A]/10 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/85 before:to-transparent " +
        className
      }
    />
  );
}

function BubbleSkeleton({ tail, className = "", style }) {
  return (
    <div
      style={style}
      aria-hidden="true"
      className={
        "relative box-border w-full max-w-full rounded-[2rem] border border-[#1A1A1A]/10 bg-white/90 p-4 text-left shadow-[0_20px_50px_-20px_rgba(26,26,26,0.2)] backdrop-blur-md max-[1300px]:rounded-[1.5rem] max-[1300px]:p-3.5 " +
        className
      }
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 max-[1300px]:gap-2.5">
        <ShimmerBar className="h-16 w-16 shrink-0 rounded-2xl max-[1300px]:h-12 max-[1300px]:w-12 max-[1300px]:rounded-xl" />

        <div className="min-w-0 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <ShimmerBar className="h-3.5 w-32 rounded-full max-[1300px]:w-24" />
            <ShimmerBar className="h-3 w-16 rounded-full" />
          </div>

          <div className="space-y-1.5">
            <ShimmerBar className="h-3 w-full rounded-full" />
            <ShimmerBar className="h-3 w-4/5 rounded-full" />
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <ShimmerBar className="h-6 w-6 shrink-0 rounded-full max-[1300px]:h-5 max-[1300px]:w-5" />
            <ShimmerBar className="h-2.5 w-24 rounded-full" />
            <ShimmerBar className="h-2.5 w-14 rounded-full" />
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className={
          "absolute -bottom-2 h-5 w-5 rotate-45 border-b border-r border-[#1A1A1A]/10 bg-white/90 max-[1300px]:h-4 max-[1300px]:w-4 " +
          (tail === "left" ? "left-8" : "right-8")
        }
      />
    </div>
  );
}

function Bubble({ review, tail, className = "", style }) {
  return (
    <article
      style={style}
      className={
        "relative box-border w-full max-w-full rounded-[2rem] border border-[#1A1A1A]/10 bg-[#FAF8F5]/90 p-4 text-left shadow-[0_20px_50px_-20px_rgba(26,26,26,0.25)] backdrop-blur-md animate-[float_6s_ease-in-out_infinite] max-[1300px]:rounded-[1.5rem] max-[1300px]:p-3.5 " +
        className
      }
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 max-[1300px]:gap-2.5">
        <img
          src={review.productImage}
          alt={review.product}
          className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-2 ring-[#FBD511] max-[1300px]:h-12 max-[1300px]:w-12 max-[1300px]:rounded-xl"
        />
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-medium text-[#1A1A1A] max-[1300px]:text-xs">
              {review.product}
            </p>
            <StarRating
              value={review.rating}
              size={12}
              className="shrink-0 text-[#FBD511]"
            />
          </div>
          <p className="mt-1 text-sm font-normal leading-snug text-[#1A1A1A]/75 max-[1300px]:text-xs max-[1300px]:leading-relaxed">
            &ldquo;{review.text}&rdquo;
          </p>
          <div className="mt-2 flex items-center gap-2 max-[1300px]:mt-1.5">
            <img
              src={review.avatar}
              alt={review.name}
              className="h-6 w-6 shrink-0 rounded-full object-cover max-[1300px]:h-5 max-[1300px]:w-5"
            />
            <span className="truncate text-xs font-medium text-[#1A1A1A] max-[1300px]:text-[11px]">
              {review.name}
            </span>
            <span className="truncate text-xs font-normal text-[#1A1A1A]/50 max-[1300px]:text-[11px]">
              · {review.handle}
            </span>
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className={
          "absolute -bottom-2 h-5 w-5 rotate-45 border-b border-r border-[#1A1A1A]/10 bg-[#FAF8F5]/90 max-[1300px]:h-4 max-[1300px]:w-4 " +
          (tail === "left" ? "left-8" : "right-8")
        }
      />
    </article>
  );
}

const DEFAULT_FORM = {
  name: "",
  handle: "",
  product: "Velvet Matte Lip Elixir",
  rating: 5,
  text: "",
};

function validateReviewForm(values) {
  const errors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = "Please enter your name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const trimmedHandle = values.handle.trim();
  if (trimmedHandle) {
    const normalizedHandle = trimmedHandle.startsWith("@")
      ? trimmedHandle.slice(1)
      : trimmedHandle;
    if (!/^[a-zA-Z0-9._]{2,30}$/.test(normalizedHandle)) {
      errors.handle = "Use a valid handle (letters, numbers, . or _).";
    }
  }

  const trimmedProduct = values.product.trim();
  if (!trimmedProduct) {
    errors.product = "Please enter the product name.";
  } else if (trimmedProduct.length < 2) {
    errors.product = "Product name must be at least 2 characters.";
  }

  const numericRating = Number(values.rating);
  if (
    !Number.isInteger(numericRating) ||
    numericRating < 1 ||
    numericRating > 5
  ) {
    errors.rating = "Please select a rating from 1 to 5 stars.";
  }

  const trimmedText = values.text.trim();
  if (!trimmedText) {
    errors.text = "Please write your review.";
  } else if (trimmedText.length < 10) {
    errors.text = "Review must be at least 10 characters long.";
  }

  return errors;
}

export default function Reviews({ isLoading = false }) {
  const [reviewsList, setReviewsList] = useState(initialReviews);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [thankYouReview, setThankYouReview] = useState(null);
  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  const layout = [
    "min-[1301px]:mr-12 max-[1300px]:mr-4",
    "min-[1301px]:ml-12 max-[1300px]:mr-4 max-[1300px]:ml-4",
    "min-[1301px]:mr-6 max-[1300px]:mr-4",
    "min-[1301px]:ml-16 max-[1300px]:mr-4 max-[1300px]:ml-6",
    "min-[1301px]:mr-10 max-[1300px]:mr-4",
  ];

  const handleOpenModal = () => {
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData(DEFAULT_FORM);
    setErrors({});
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    const validationErrors = validateReviewForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedHandle = formData.handle.trim();
    const trimmedProduct = formData.product.trim();
    const trimmedText = formData.text.trim();

    const cleanHandle = trimmedHandle
      ? trimmedHandle.startsWith("@")
        ? trimmedHandle
        : `@${trimmedHandle}`
      : "@snapaholic.lb";

    const fallbackItem = initialReviews[0] || {};

    const newReview = {
      id: `review-${Date.now()}`,
      name: trimmedName,
      handle: cleanHandle,
      product: trimmedProduct,
      tag: "Community",
      date: "Just now",
      verified: true,
      rating: Number(formData.rating),
      text: trimmedText,
      productImage: fallbackItem.productImage || heroSrc,
      avatar: fallbackItem.avatar || heroSrc,
    };

    setReviewsList((prev) => [newReview, ...prev]);
    handleCloseModal();
    setThankYouReview(newReview);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-[#FAF8F5] text-[#1A1A1A]"
    >
      <style>{`
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes shimmer{100%{transform:translateX(100%)}}
      `}</style>

      <img
        src={heroSrc}
        alt="Customer holding a Lumière serum bottle"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/45 to-[#FAF8F5]/50"
      />

      <div className="relative mx-auto grid min-h-[780px] max-w-7xl grid-cols-1 px-4 py-14 sm:px-6 min-[901px]:grid-cols-[1.25fr_1fr] min-[901px]:py-20 max-[1300px]:pr-6 lg:px-8">
        <div className="hidden min-[901px]:block" />

        <div className="flex min-w-0 flex-col items-center justify-center text-center min-[901px]:items-start min-[901px]:text-left">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1A1A1A] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF8F5] max-[1300px]:px-3 max-[1300px]:py-1 max-[1300px]:text-[11px]">
            <Sparkles className="h-3.5 w-3.5 text-[#FBD511]" /> 4.9 / 5 · 12k+ reviews
          </span>

          <h2
            id="reviews-heading"
            className="mt-5 font-serif text-4xl font-normal leading-tight tracking-tight text-[#1A1A1A] md:text-5xl lg:text-6xl max-[1300px]:mt-3 max-[1300px]:text-3xl"
          >
            What they&apos;re{" "}
            <span className="italic underline decoration-[#FBD511] decoration-4 underline-offset-8">
              saying
            </span>
          </h2>

          {/* الفقاعات أو Skeleton أثناء التحميل */}
          <div className="mt-8 flex w-full max-w-lg flex-col gap-5 min-[901px]:mt-10 min-[901px]:max-w-full min-[901px]:gap-6 max-[1300px]:max-w-[26rem] max-[1300px]:gap-4 max-[1300px]:pr-3">
            {isLoading
              ? [0, 1, 2, 3].map((idx) => (
                  <BubbleSkeleton
                    key={idx}
                    tail={idx % 2 === 0 ? "left" : "right"}
                    className={layout[idx] ?? ""}
                  />
                ))
              : reviewsList.slice(0, 4).map((r, i) => (
                  <Bubble
                    key={r.id}
                    review={r}
                    tail={i % 2 === 0 ? "left" : "right"}
                    className={layout[i] ?? ""}
                    style={{ animationDelay: `${i * 0.8}s` }}
                  />
                ))}
          </div>

          <div className="mt-8 flex w-full justify-center min-[901px]:mt-10 min-[901px]:justify-start max-[1300px]:mt-6">
            <Button
              type="button"
              onClick={handleOpenModal}
              className="mx-auto w-fit !rounded-full !bg-[#FBD511] px-7 py-3 !font-medium !text-[#1A1A1A] shadow-sm transition-colors hover:!bg-[#e8c30c] focus-visible:ring-2 focus-visible:ring-[#1A1A1A] min-[901px]:mx-0 max-[1300px]:px-5 max-[1300px]:py-2.5 max-[1300px]:text-xs"
            >
              Write a review
            </Button>
          </div>
        </div>
      </div>

      {/* Pop-up Modal لكتابة تقييم جديد */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-review-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/55 p-4 backdrop-blur-xs"
          onClick={handleCloseModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#1A1A1A]/10 bg-[#FAF8F5] p-5 text-[#1A1A1A] shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-3.5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B84A68]">
                  Snapaholic Community
                </p>
                <h3
                  id="write-review-modal-title"
                  className="mt-0.5 font-serif text-2xl font-normal text-[#1A1A1A]"
                >
                  Write a Review
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close review modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A]/15 bg-white text-[#1A1A1A] transition-colors hover:bg-[#FBD511]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitReview}
              noValidate
              className="mt-4 space-y-4"
            >
              <div>
                <label
                  htmlFor="review-name"
                  className="mb-1 block text-xs font-medium text-[#1A1A1A]"
                >
                  Your Name *
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  placeholder="e.g. Maya Haddad"
                  aria-invalid={Boolean(errors.name)}
                  className={`h-10 w-full rounded-xl border bg-white px-3.5 text-sm font-normal text-[#1A1A1A] focus:outline-none ${
                    errors.name
                      ? "border-[#B84A68] focus:border-[#B84A68]"
                      : "border-[#1A1A1A]/15 focus:border-[#1A1A1A]"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-normal text-[#B84A68]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-handle"
                    className="mb-1 block text-xs font-medium text-[#1A1A1A]"
                  >
                    Instagram / Handle
                  </label>
                  <input
                    id="review-handle"
                    type="text"
                    value={formData.handle}
                    onChange={(e) => handleFieldChange("handle", e.target.value)}
                    placeholder="@maya.lb"
                    aria-invalid={Boolean(errors.handle)}
                    className={`h-10 w-full rounded-xl border bg-white px-3.5 text-sm font-normal text-[#1A1A1A] focus:outline-none ${
                      errors.handle
                        ? "border-[#B84A68] focus:border-[#B84A68]"
                        : "border-[#1A1A1A]/15 focus:border-[#1A1A1A]"
                    }`}
                  />
                  {errors.handle && (
                    <p className="mt-1 text-xs font-normal text-[#B84A68]">
                      {errors.handle}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="review-product"
                    className="mb-1 block text-xs font-medium text-[#1A1A1A]"
                  >
                    Product *
                  </label>
                  <input
                    id="review-product"
                    type="text"
                    value={formData.product}
                    onChange={(e) =>
                      handleFieldChange("product", e.target.value)
                    }
                    placeholder="Product name"
                    aria-invalid={Boolean(errors.product)}
                    className={`h-10 w-full rounded-xl border bg-white px-3.5 text-sm font-normal text-[#1A1A1A] focus:outline-none ${
                      errors.product
                        ? "border-[#B84A68] focus:border-[#B84A68]"
                        : "border-[#1A1A1A]/15 focus:border-[#1A1A1A]"
                    }`}
                  />
                  {errors.product && (
                    <p className="mt-1 text-xs font-normal text-[#B84A68]">
                      {errors.product}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-[#1A1A1A]">
                  Rating *
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= formData.rating;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleFieldChange("rating", star)}
                        aria-label={`Rate ${star} out of 5 stars`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#1A1A1A]/10 bg-white transition-transform hover:scale-105"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            active
                              ? "fill-[#FBD511] text-[#FBD511]"
                              : "text-[#1A1A1A]/25"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                {errors.rating && (
                  <p className="mt-1 text-xs font-normal text-[#B84A68]">
                    {errors.rating}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor="review-text"
                    className="block text-xs font-medium text-[#1A1A1A]"
                  >
                    Your Review *
                  </label>
                  <span className="text-[11px] font-normal text-[#1A1A1A]/50">
                    {formData.text.trim().length}/10 min
                  </span>
                </div>
                <textarea
                  id="review-text"
                  rows={3}
                  value={formData.text}
                  onChange={(e) => handleFieldChange("text", e.target.value)}
                  placeholder="Share your experience with texture, scent, or delivery in Lebanon..."
                  aria-invalid={Boolean(errors.text)}
                  className={`w-full rounded-xl border bg-white p-3.5 text-sm font-normal text-[#1A1A1A] focus:outline-none ${
                    errors.text
                      ? "border-[#B84A68] focus:border-[#B84A68]"
                      : "border-[#1A1A1A]/15 focus:border-[#1A1A1A]"
                  }`}
                />
                {errors.text && (
                  <p className="mt-1 text-xs font-normal text-[#B84A68]">
                    {errors.text}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-full border border-[#1A1A1A]/15 bg-white px-4 py-2 text-xs font-medium text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
                >
                  Cancel
                </button>
                <Button
                  type="submit"
                  className="!rounded-full !bg-[#FBD511] px-5 py-2 text-xs !font-medium !text-[#1A1A1A] hover:!bg-[#e8c30c]"
                >
                  Post Review
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pop-up رسالة شكر بعد نشر التقييم */}
      {thankYouReview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="thank-you-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/55 p-4 backdrop-blur-xs"
          onClick={() => setThankYouReview(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl border border-[#1A1A1A]/10 bg-[#FAF8F5] p-6 text-center text-[#1A1A1A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setThankYouReview(null)}
              aria-label="Close thank you message"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A1A1A]/15 bg-white text-[#1A1A1A] transition-colors hover:bg-[#FBD511]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FBD511]/35 text-[#1A1A1A]">
              <CheckCircle2 className="h-6 w-6 text-[#1A1A1A]" />
            </div>

            <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B84A68]">
              Review Published
            </p>

            <h3
              id="thank-you-modal-title"
              className="mt-1 font-serif text-2xl font-normal text-[#1A1A1A]"
            >
              Thank you, {thankYouReview.name}!
            </h3>

            <p className="mt-2 text-sm font-normal leading-relaxed text-[#1A1A1A]/75">
              Your review for{" "}
              <span className="font-medium text-[#1A1A1A]">
                {thankYouReview.product}
              </span>{" "}
              is now live in our community feed.
            </p>

            <Button
              type="button"
              onClick={() => setThankYouReview(null)}
              className="mt-6 w-full !rounded-full !bg-[#FBD511] py-2.5 text-xs !font-medium !text-[#1A1A1A] hover:!bg-[#e8c30c]"
            >
              Done
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}