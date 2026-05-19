import Hero from "@/components/landing/hero";
import Categories from "@/components/landing/categories";
import TrendingCourses from "@/components/landing/trending-courses";
import Instructors from "@/components/landing/instructors";
import Testimonials from "@/components/landing/testimonials";
import Stats from "@/components/landing/stats";
import FAQ from "@/components/landing/faq";
import CTA from "@/components/landing/cta";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Categories />
      <TrendingCourses />
      <Stats />
      <Instructors />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}
