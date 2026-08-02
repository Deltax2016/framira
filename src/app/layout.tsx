import type { Metadata } from "next";
import { Zain, IBM_Plex_Sans_Arabic, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { LangProvider } from "@/lib/i18n";
import { ANALYTICS_SRC, ANALYTICS_KEY } from "@/lib/content";
import Analytics from "@/components/Analytics";
import "./globals.css";

const zain = Zain({
  variable: "--font-zain",
  subsets: ["arabic", "latin"],
  weight: ["700", "800", "900"],
});

const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-plex",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "FRAMIRA — استوديو مونتاج مستقل",
  description:
    "نحوّل لقطاتك الخام إلى فيديوهات احترافية تنمو بها حساباتك — مونتاج يوتيوب وريلز، تصميم مصغرات، وتسليم سريع. ودورة عملية لتعلّم المونتاج من الهاتف.",
  openGraph: {
    title: "FRAMIRA — استوديو مونتاج مستقل",
    description:
      "مونتاج احترافي لصنّاع المحتوى والشركات + دورة تعلّم المونتاج من الهاتف.",
    images: ["/images/og-home.png"],
    locale: "ar",
    type: "website",
  },
  icons: { icon: "/icon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // dir stays LTR by design: switching language must never mirror the layout
    <html
      lang="ar"
      dir="ltr"
      className={`${zain.variable} ${plex.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LangProvider>
          {children}
          <Analytics />
        </LangProvider>
        <Script src={ANALYTICS_SRC} data-key={ANALYTICS_KEY} />
      </body>
    </html>
  );
}
