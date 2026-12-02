// src/components/ui/BrandRow.jsx
export default function BrandRow({ items, reverse = false }) {
  const loop = [...items, ...items];

  return (
    <div className="group/row flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div
        className="flex shrink-0 items-center gap-10 pr-10 group-hover/row:[animation-play-state:paused]"
        style={{
          animation: `brand-marquee 38s linear infinite${reverse ? " reverse" : ""}`,
        }}
      >
        {loop.map((brand, index) => {
          const isDuplicate = index >= items.length;
          return (
            <a
              key={`${brand.name}-${index}`}
              href={brand.href || "#"}
              aria-hidden={isDuplicate}
              tabIndex={isDuplicate ? -1 : 0}
              className="group flex shrink-0 items-center gap-10 whitespace-nowrap focus:outline-none focus-visible:text-[#FBD511]"
            >
              <span className="font-serif text-3xl italic text-[#FAF8F5]/35 transition-colors duration-300 group-hover:text-[#FBD511] md:text-4xl">
                {brand.name}
              </span>
              <span aria-hidden="true" className="text-2xl text-[#FBD511]">
                ✦
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}