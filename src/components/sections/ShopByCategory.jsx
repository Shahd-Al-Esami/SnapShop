import SectionHeading from "../ui/SectionHeading";
import CategoryCard from "../ui/CategoryCard";
import { CATEGORIES } from "../constants/Categories";


const EDITORIAL_SLOTS = [
  "sm:col-span-2 lg:col-span-6 lg:row-span-2", // 1. البطاقة الرئيسية الكبرى (يسار)
  "lg:col-span-3",                             // 2. أعلى وسط
  "lg:col-span-3",                             // 3. أعلى يمين
  "lg:col-span-3",                             // 4. أسفل وسط
  "lg:col-span-3",                             // 5. أسفل يمين (Limited Editions)
];

export default function ShopByCategory() {
  return (
    <section
      id="shop-by-category"
      aria-labelledby="shop-by-category-heading"
      className="w-full bg-[#FFFFFF] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <SectionHeading
          id="shop-by-category-heading"
          eyebrow="Curated Departments"
          title="Shop by Category"
          description="Explore authentic beauty essentials across 250+ global brands, tailored to every step of your routine."
          actionLabel="View All Products"
          actionHref="#featured-products"
        />

        {/* شبكة Editorial متجاوبة */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
          {CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              featured={index === 0}
              className={EDITORIAL_SLOTS[index] || "lg:col-span-3"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}