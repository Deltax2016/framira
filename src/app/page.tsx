import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import { TrustMarquee, Stats } from "@/components/home/TrustStats";
import Services from "@/components/home/Services";
import Stories from "@/components/home/Stories";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import CoursePromo from "@/components/home/CoursePromo";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustMarquee />
        <Stats />
        <Services />
        <Stories />
        <Testimonials />
        <Pricing />
        <CoursePromo />
      </main>
      <Footer />
    </>
  );
}
