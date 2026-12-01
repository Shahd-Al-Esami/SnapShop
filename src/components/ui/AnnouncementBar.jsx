const AnnouncementBar = ({ onShopClick }) => {
  return (
    <div
      role="region"
      aria-label="Store announcements"
      className="w-full bg-gradient-to-r from-[#131212]  to-[#b89b0c] text-white border-b border-white/10"
    >
      <div className="mx-auto flex min-h-10 max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-xs sm:text-[13.5px] leading-snug">
        <p className="font-normal text-neutral-100">
          <span className="font-bold text-[#FBD511]">
            $5 Delivery &amp; Cash on Delivery
          </span>{" "}
          across Lebanon — 100% Authentic Beauty
        </p>

        <a
          href="#featured-products"
          onClick={onShopClick}
          className="inline-flex min-h-8 items-center whitespace-nowrap px-2 py-1 font-semibold text-white underline decoration-[#FBD511] underline-offset-4 transition-opacity hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[#FBD511]/60 rounded"
        >
          Shop Now
        </a>
      </div>
    </div>
  );
};

export default AnnouncementBar;