// src/components/ui/BrandTile.jsx
import { ArrowUpRight } from "lucide-react";

function highlightText(text, query) {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query);
  if (index < 0) return text;

  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded bg-[#FBD511] px-0.5 text-[#1A1A1A]">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
}

export default function BrandCard({ brand, query = "", index = 0 }) {
  return (
    <a
      href={brand.href || "#"}
      style={{ animationDelay: `${index * 60}ms` }}
      className="group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-3xl border border-[#FAF8F5]/10 bg-[#FAF8F5]/[0.04] p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#FBD511]/60 hover:bg-[#FAF8F5]/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD511]"
    >
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF8F5]/50">
        <span>{brand.tag}</span>
        {brand.badge ? (
          <span className="rounded-full bg-[#FBD511] px-2.5 py-0.5 font-bold text-[#1A1A1A]">
            {brand.badge}
          </span>
        ) : (
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FBD511]" />
        )}
      </div>

      <div>
        <p className="font-serif text-3xl leading-none text-[#FAF8F5]">
          {highlightText(brand.name, query)}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#FAF8F5]/45">
          {highlightText(brand.origin, query)}
        </p>
      </div>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#FBD511] transition-all duration-500 group-hover:w-full"
      />
    </a>
  );
}