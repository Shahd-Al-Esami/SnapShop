// Button.jsx
const VARIANTS = {
  primary:
    "bg-[#FBD511] text-[#1A1A1A] hover:bg-[#E2C00F] focus-visible:ring-[#1A1A1A]/30 shadow-md",
  dark:
    "bg-[#1A1A1A] text-[#FBD511] hover:bg-neutral-800 focus-visible:ring-[#FBD511]/60 shadow-md",
  sale:
    "sale-shimmer-effect bg-[#B84A68] text-[#f9f0f0] hover:bg-[#993c55] focus-visible:ring-[#B84A68]/40 shadow-md",
  outline:
    "border-2 border-[#1A1A1A] bg-white/90 text-[#1A1A1A] hover:border-[#FBD511] hover:bg-[#FBD511] focus-visible:ring-[#1A1A1A]/20",
};

const SIZES = {
  sm: "h-9 px-4 text-xs sm:text-sm",
  md: "h-11 sm:h-12 px-5 sm:px-7 text-xs sm:text-sm md:text-base",
  lg: "h-12 sm:h-13 px-6 sm:px-8 text-sm sm:text-base",
};

export default function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  size = "md",
  icon = null,
  fullWidth = false,
  disabled = false,
  className = "",
  onClick,
  ...props
}) {
  const classes = [
    "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-bold",
    "transition-all duration-200 select-none",
    "hover:-translate-y-0.5 active:translate-y-0",
    "focus:outline-none focus-visible:ring-4",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && <span className="relative z-10 inline-flex shrink-0">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </>
  );

  if (href && !disabled) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}