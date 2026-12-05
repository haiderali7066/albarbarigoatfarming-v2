import dynamic from "next/dynamic";
import { FaStar } from "react-icons/fa";
import HeroCarousel from "@/components/home/HeroCarousel";

const CardsSection = dynamic(() => import("@/components/home/4services"));
const AboutUs = dynamic(() => import("@/components/home/aboutus"));
const ServicesShowcase = dynamic(() => import("@/components/home/ourservices"));
const FeaturedBreeds = dynamic(() => import("@/components/home/produts"));
const SadqahBanner = dynamic(() => import("@/components/home/sadqabanner"));
const PaymentSection = dynamic(() => import("@/components/home/paymentsection"));
const DeliveryAreasSection = dynamic(
  () => import("@/components/home/DeliveryAreasSection")
);
const SupportOrderSection = dynamic(
  () => import("@/components/home/Supportform")
);
const CommunityReviews = dynamic(() => import("@/components/home/reviews"));
const GoatBlogSection = dynamic(() => import("@/components/home/blogsection"));

const MARQUEE_ITEMS = [
  "100% Certified Barbari Breeds",
  "Free Doorstep Delivery in Lahore",
  "Healthy Bakra for Aqeeqah & Sadqah",
  "Fully Vaccinated & Medically Examined Livestock",
  "Premium Quality Meat & High Milk Yield",
  "Pakistan's Trusted Goat Farm",
];

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      <div className="relative w-full bg-[#ffc222] py-4 md:py-5 overflow-hidden select-none border-y-2 border-[#0a1a0f]/10 shadow-md z-30">
        <div className="marquee flex items-center gap-12 pr-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <div
              key={idx}
              className="flex items-center gap-6 whitespace-nowrap"
            >
              <span className="text-[#0a1a0f] font-sans font-extrabold text-sm md:text-base tracking-wider uppercase">
                {text}
              </span>
              <FaStar className="text-[#1a5a1f] text-xs md:text-sm shrink-0" />
            </div>
          ))}
        </div>
      </div>

      <CardsSection />
      <AboutUs />
      <ServicesShowcase />
      <FeaturedBreeds />
      <SadqahBanner />
      <PaymentSection />
      <DeliveryAreasSection />
      <SupportOrderSection />
      <CommunityReviews />
      <GoatBlogSection />
    </>
  );
}
