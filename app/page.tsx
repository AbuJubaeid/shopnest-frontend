import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { BestSellers } from "@/components/home/BestSellers";
import { FlashSale } from "@/components/home/FlashSale";
import { AIRecommended } from "@/components/home/AIRecommended";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { LatestBlog } from "@/components/home/LatestBlog";
import { Newsletter } from "@/components/home/Newsletter";
import { FAQ } from "@/components/home/FAQ";
import { CTABanner } from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <TrendingProducts />
      <FlashSale />
      <BestSellers />
      <AIRecommended />
      <Stats />
      <Testimonials />
      <LatestBlog />
      <Newsletter />
      <FAQ />
      <CTABanner />
    </>
  );
}
