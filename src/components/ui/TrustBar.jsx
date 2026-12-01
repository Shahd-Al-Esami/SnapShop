// TrustBar.jsx
const TRUST_ITEMS = [
  {
    id: "authentic",
    title: "100% Authentic",
    subtitle: "Original global brands",
    icon: (
      <svg
        className="h-5 w-5 text-[#1A1A1A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
  {
    id: "delivery",
    title: "Fast Lebanon Delivery",
    subtitle: "2–5 business days",
    icon: (
      <svg
        className="h-5 w-5 text-[#1A1A1A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
        />
      </svg>
    ),
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    subtitle: "Pay safely at your door",
    icon: (
      <svg
        className="h-5 w-5 text-[#1A1A1A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
        />
      </svg>
    ),
  },
  {
    id: "support",
    title: "Expert Support",
    subtitle: "Personalized beauty advice",
    icon: (
      <svg
        className="h-5 w-5 text-[#1A1A1A]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.9"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12a7.5 7.5 0 0115 0v3.75a2.25 2.25 0 01-2.25 2.25h-1.5v-5.25h3.75M4.5 12v3.75A2.25 2.25 0 006.75 18h1.5v-5.25H4.5m9 5.25v1.125a1.875 1.875 0 01-1.875 1.875h-1.5"
        />
      </svg>
    ),
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Store guarantees and delivery info"
      className="w-full border-b border-[#1A1A1A]/10 bg-[#FAF8F5]"
    >
      <div className="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#1A1A1A]/10">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-[#1A1A1A]/8 bg-white px-3.5 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-4 lg:justify-center lg:rounded-none lg:border-0 lg:bg-transparent lg:px-5 lg:py-1 lg:shadow-none"
            >
              {/* Icon Badge (Yellow #FBD511 Accent) */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FBD511] ring-4 ring-[#FBD511]/20 sm:h-11 sm:w-11">
                {item.icon}
              </div>

              {/* Text Content */}
              <div className="min-w-0">
                <h2 className="truncate text-[13px] font-bold leading-snug text-[#1A1A1A] sm:text-sm">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs leading-tight text-neutral-600">
                  {item.subtitle}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}