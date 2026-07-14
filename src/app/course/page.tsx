import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseHero from "@/components/course/CourseHero";
import {
  Benefits,
  Syllabus,
  Instructor,
  Audience,
  Reviews,
  Faq,
} from "@/components/course/Sections";
import CourseReel from "@/components/course/CourseReel";
import PriceCard from "@/components/course/PriceCard";
import FinalCta from "@/components/course/FinalCta";
import { paymentsEnabled } from "@/lib/server/env";

export const metadata: Metadata = {
  title: "دورة المونتاج بالهاتف — FRAMIRA",
  description:
    "تعلّم تطلع فلوس من مونتاج الهاتف: دورة عملية من الصفر حتى أول عميل — 9 محاور، مكتبة ملفات وقوالب، ومتابعة مباشرة.",
  openGraph: {
    title: "دورة المونتاج بالهاتف — FRAMIRA",
    description: "من الصفر حتى أول عميل — كل الشرح على الهاتف وبأبسط الأدوات.",
    images: ["/images/og-course.png"],
    type: "website",
  },
};

export default function CoursePage() {
  const payments = paymentsEnabled();
  return (
    <>
      <Header />
      <main className="flex-1">
        <CourseHero />
        <Benefits />
        <Syllabus />
        <Instructor />
        <Audience />
        <CourseReel />
        <Reviews />
        <PriceCard paymentsEnabled={payments} />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
