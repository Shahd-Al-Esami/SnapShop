import Button from "./Button";

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
   tone = "light", 
  actionVariant = "outline",
  className = "",
}) {
  return (
    <div
      className={`mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end ${className}`}
    >
      <div className="min-w-0">
        {eyebrow && (
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#FBD511]/70 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A] sm:text-xs">
            <span
              className="h-2 w-2 rounded-full bg-[#FBD511]"
              aria-hidden="true"
            />
            {eyebrow}
          </span>
        )}

        <h2
          id={id}
          className="text-2xl font-extrabold tracking-tight text-[#1A1A1A] min-[380px]:text-3xl sm:text-4xl"
        >
          {title}
        </h2>

        {description && (
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#4A4A4A] sm:text-sm md:text-base">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <div className="shrink-0">
          <Button href={actionHref} variant={actionVariant} size="sm">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}