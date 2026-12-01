const ArrowIcon = () => (
  <svg
    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
    />
  </svg>
);

export default function CategoryCard({
  category,
  featured = false,
  className = "",
}) {
  const { title, subtitle, href, badge, accent = "gold", image, video } =
    category;
  const isLimited = accent === "pink";
  const shouldShowVideo = Boolean(video);

  return (
    <a
      href={href}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl  bg-[#1A1A1A] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FBD511] ${
        featured
          ? "min-h-[280px] sm:min-h-[340px] lg:min-h-[540px]"
          : "min-h-[220px] sm:min-h-[250px] lg:min-h-[258px]"
      } ${
        isLimited ? "border-[#B84A68]/60" : "border-[#1A1A1A]/10"
      } ${className}`}
    >
      {/* عرض الفيديو في البطاقة الكبيرة عند توفره، وإلا صورة */}
      {shouldShowVideo ? (
        <video
          src={video}
          poster={image}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      {/* تدرج لوني متدرج لحماية وضوح النصوص */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-300 ${
          featured
            ? "bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/30 to-transparent"
            : "bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/40 to-transparent"
        }`}
      />

      {/* الشارة العلوية */}
      {badge && (
        <div className="absolute left-3.5 top-3.5 z-10 sm:left-5 sm:top-5">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm sm:text-xs ${
              isLimited
                ? "sale-shimmer-effect bg-[#B84A68] text-[#f9f0f0]"
                : "bg-[#FBD511] text-[#1A1A1A]"
            }`}
          >
            <span className="relative z-10">{badge}</span>
          </span>
        </div>
      )}

      {/* المحتوى السفلي */}
      <div
        className={`relative z-10 flex items-end justify-between gap-3 ${
          featured ? "p-5 sm:p-7" : "p-4 sm:p-5"
        }`}
      >
        <div className="min-w-0">
          <h3
            className={`font-extrabold tracking-tight text-white ${
              featured
                ? "text-2xl sm:text-3xl lg:text-4xl"
                : "text-lg sm:text-xl"
            }`}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className={`mt-1 text-white/80 ${
                featured
                  ? "max-w-sm text-xs sm:text-sm md:text-base"
                  : "line-clamp-1 text-xs sm:text-sm"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <span
          aria-hidden="true"
          className={`inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
            featured ? "h-11 w-11 sm:h-12 sm:w-12" : "h-9 w-9 sm:h-10 sm:w-10"
          } ${
            isLimited
              ? "bg-[#B84A68] text-white group-hover:bg-[#993c55]"
              : "bg-white/95 text-[#1A1A1A] group-hover:bg-[#FBD511]"
          }`}
        >
          <ArrowIcon />
        </span>
      </div>
    </a>
  );
}