// src/components/sections/FeaturedBrands.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";

import SectionHeading from "../ui/SectionHeading";
import { FEATURED_BRANDS } from "../constants/Brands";

export default function FeaturedBrands() {
  const sliderBrands = [...FEATURED_BRANDS, ...FEATURED_BRANDS];

  return (
    <section
      id="featured-brands"
      aria-labelledby="featured-brands-heading"
      className="w-full border-y border-[#1A1A1A]/8 bg-[#FFFFFF] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <SectionHeading
          id="featured-brands-heading"
          eyebrow="Global Houses"
          title="Featured Brands"
          description="Handpicked icons from our 250+ authentic international beauty roster."
          actionLabel="Browse All 250+ Brands"
          actionHref="#all-brands"
        />

        <div className="mt-4 sm:mt-6">
          <Swiper
            modules={[Autoplay, FreeMode]}
            loop={true}
            freeMode={true}
            grabCursor={true}
            speed={1500}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              320: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 36,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 48,
              },
              1280: {
                slidesPerView: 5,
                spaceBetween: 56,
              },
            }}
            className="w-full py-4"
          >
            {sliderBrands.map((brand, index) => (
              <SwiperSlide
                key={`${brand.id}-${index}`}
                className="!flex items-center justify-center"
              >
                <a
                  href={brand.href}
                  className="group relative inline-flex flex-col items-center justify-center px-3 py-2 text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD511]"
                >
                  {/* اسم البراند مع نقطة لونية مميزة */}
                  <div className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${brand.dotColor}`}
                    />
                    <span
                      className={`text-lg transition-transform duration-300 group-hover:scale-105 sm:text-xl lg:text-2xl ${brand.nameClass}`}
                    >
                      {brand.name}
                    </span>
                  </div>

                  {/* السطر الفرعي الملون */}
                  {brand.subName && (
                    <span
                      className={`mt-1 text-[9px] font-bold uppercase tracking-[0.32em] transition-opacity duration-300 group-hover:opacity-100 ${brand.subClass}`}
                    >
                      {brand.subName}
                    </span>
                  )}

                  {/* خط سفلي ملون يمتد عند التمرير */}
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-[2.5px] w-4 rounded-full transition-all duration-300 group-hover:w-14 ${brand.lineColor}`}
                  />
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}