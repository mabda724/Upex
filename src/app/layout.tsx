import type { Metadata } from "next";
import { Inter, Cairo, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-cairo",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Upex - Premium Online Learning Platform",
  description: "تعلم من أفضل الخبرات. منصة تعليمية عصرية لتطوير مهاراتك.",
  keywords: ["online courses", "education", "learning", "Udemy alternative", "online learning platform"],
  openGraph: {
    title: "Upex - Premium Online Learning Platform",
    description: "تعلم من أفضل الخبرات. منصة تعليمية عصرية لتطوير مهاراتك.",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className={`${inter.variable} ${cairo.variable} ${poppins.variable} font-sans bg-dark text-white antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
