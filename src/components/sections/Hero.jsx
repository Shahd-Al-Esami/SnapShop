import hero3 from "../../assets/hero3.jpg";
import Button from "../ui/Button.jsx";

export default function HeroSection() {
  return (
    <section
      className="relative flex w-full flex-col items-center justify-start overflow-hidden
                  min-h-[440px] sm:min-h-[500px]
                 lg:h-[calc(100svh-4rem)] lg:max-h-[600px]
                 pt-6 sm:pt-8 md:pt-12 lg:pt-14 pb-8 sm:pb-12"
      aria-labelledby="hero-heading"
    >
      {/* طبقة الصورة: تغطي كامل المساحة وتتمركز بالأسفل */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={hero3}
          alt="snapshop hero image"
          className="block h-full w-full object-cover object-bottom"
        />
      </div>

      {/* هالة دائرية/بيضاوية متدرجة تمتد خلف كامل كتلة النص لزيادة التباين */}
      <div
        className=" pointer-events-none absolute inset-x-0 top-0 z-[1] flex justify-center overflow-hidden pt-2 sm:pt-4"
        aria-hidden="true"
      >
        <div
          className="h-[360px] w-screen max-w-4xl rounded-full blur-2xl sm:h-[420px] sm:w-[92%] lg:h-[460px] lg:w-[82%] sm:blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(250, 248, 245, 0.96) , rgba(250, 248, 245,0.5) 55%, rgba(250, 248, 245, 0.5)55% )",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-3 text-center sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FBD511]/60 bg-white/85 px-3.5 py-1 backdrop-blur-sm sm:mb-4 sm:px-4 sm:py-1.5">
          <svg
            className="h-3.5 w-3.5 text-[#1A1A1A] sm:h-4 sm:w-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 22S4 15 4 9a8 8 0 0 1 16 0c0 6-8 13-8 13zm0-11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
          </svg>
          <span className="text-[11px] font-medium uppercase tracking-wide text-[#4A4A4A] sm:text-xs">
            Serving all Lebanon
          </span>
        </div>

        {/* Headline */}
        <h1
          id="hero-heading"
          className="mb-3 w-full max-w-[20rem] text-xl font-extrabold leading-tight
                     tracking-tighter text-[#2B2420] min-[360px]:text-2xl min-[400px]:max-w-[26rem]
                     min-[400px]:text-3xl sm:mb-4 sm:max-w-2xl sm:text-4xl md:text-5xl lg:max-w-4xl lg:text-6xl"
        >
          Your Gateway to{" "}
          <span className="text-[#B84A68]">100% Authentic</span> Luxury Beauty
        </h1>

        {/* Sub-headline */}
        <p
          className="mb-5 w-full max-w-[18rem] text-xs leading-relaxed text-[#4A4A4A]
                     min-[360px]:text-sm min-[400px]:max-w-[23rem] sm:mb-6 sm:max-w-lg sm:text-base md:max-w-2xl md:text-lg"
        >
          Discover over 250+ exclusive global brands. Fast delivery across Lebanon
          (2-5 days) with the convenience of Cash on Delivery.
        </p>

        {/* CTA */}
        <Button href="#featured-products" variant="primary" size="lg">
          Shop  Now
        </Button>
      </div>

      {/* Bottom wave بدون أي فجوة */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] rotate-180 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="block h-8 w-full align-bottom sm:h-10 md:h-14"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-23.31,206.84-37.55C438.64,21.93,512.34,17.94,585,21.84c71.78,3.81,144.26,14.24,215.48,25.6C883.2,60.52,954.77,71.26,1027,73.57c72.86,2.32,145.79-1.21,215-8.5V0Z"
            fill="#FAF8F5"
          />
        </svg>
      </div>
    </section>
  );
}