import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-plex", display: "swap" });
export const metadata: Metadata = {
  title: "د. أمجد الصهيبي | طبيب أسنان — استكشف ابتسامتك بثلاثة أبعاد",
  description: "موقع د. أمجد عبد الله الصهيبي، طبيب أسنان. استكشف بنية السن والفك بنموذج تفاعلي ثلاثي الأبعاد، واطلب استشارة أو موعداً في العيادة.",
  openGraph: { locale: "ar_AR", type: "website", title: "د. أمجد الصهيبي — طبيب أسنان" },
};
export const viewport: Viewport = { themeColor: "#061a2b", viewportFit: "cover", width: "device-width", initialScale: 1 };
const ld = { "@context": "https://schema.org", "@type": "Dentist", name: "د. أمجد عبد الله محمد عبد الله الصهيبي", medicalSpecialty: "Dentistry", inLanguage: "ar" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plex.variable}>
      <body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /></body>
    </html>
  );
}
