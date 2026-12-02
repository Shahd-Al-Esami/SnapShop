// src/components/sections/FaqSection.jsx
import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import faqEditorialImg from "../../assets/reseption.jpg"; // عدّلي المسار حسب مشروعك
import { FAQ_ITEMS } from "../constants/faqs";

const PlusMinusIcon = ({ isOpen }) => (
  <span
    aria-hidden="true"
    className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full   transition-colors duration-200 ${
      isOpen
        ? " bg-[#FBD511] text-[#1A1A1A]"
        : "border-[#1A1A1A]/20 bg-transparent text-[#1A1A1A] group-hover:border-[#1A1A1A]"
    }`}
  >
    <span className="h-[4px] w-4 rounded-full bg-current" />
    <span
      className={`absolute h-4 w-[4px] rounded-full bg-current transition-transform duration-200 ${
        isOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
      }`}
    />
  </span>
);

export default function FaqSection() {
  const [openId, setOpenId] = useState( null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#FFFFFF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <SectionHeading
          id="faq-heading"
          eyebrow="Client Care"
          title="Frequently Asked Questions"
          description="Everything you need to know about authenticity, delivery across Lebanon, and returns."
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* الأسئلة على اليسار بدون بطاقات بيضاء وبخط أكبر ونوع مميز */}
          <div className="border-t border-[#1A1A1A]/15 lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className="border-b border-[#1A1A1A]/15 transition-colors xl:py-1"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBD511] sm:py-6"
                    >
                      <div className="flex flex-col gap-1.5">
                     
                        <span className="font-serif text-base  leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#FBD511] sm:text-xl lg:text-2xl">
                          {item.question}
                        </span>
                      </div>

                      <PlusMinusIcon isOpen={isOpen} />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="whitespace-pre-line pb-6 pr-12 font-serif text-sm leading-relaxed text-[#4A4A4A] sm:text-base lg:text-lg">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* الصورة على اليمين */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[#1A1A1A]/10">
              <img
                src={faqEditorialImg}
                alt="Snapaholicshop curated beauty and skincare essentials"
                loading="lazy"
                className="aspect-[5/5] w-full object-cover object-center"
              />
              {/* <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1A1A]/75 via-[#1A1A1A]/25 to-transparent p-5">
                <span className="inline-flex items-center rounded-full bg-[#FBD511] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1A1A1A]">
                  100% Authentic • Lebanon
                </span>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}