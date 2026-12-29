import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Exo_2 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";

// Cả 3 font đều phải có subset "vietnamese", nếu không các ký tự
// có dấu (ỗ, ế, ạ, ự...) sẽ không có glyph và bị fallback sang font hệ thống.
const sans = Be_Vietnam_Pro({
  variable: "--font-sans-vi",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-vi",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const display = Exo_2({
  variable: "--font-display-vi",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-dat-five.vercel.app/"),
  title: "Đỗ Tiến Đạt | Unity Developer",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    title: "Đỗ Tiến Đạt | Unity Developer",
    description: "5 dự án Unity 2D và 3D, từ giải đố đến đối kháng nhiều người chơi. Xem gameplay, mã nguồn và CV.",
    images: [{ url: "/gameplay/paw-arena/cover.webp", alt: "Paw Arena" }],
  },
  description:
    "Portfolio của Đỗ Tiến Đạt — Unity Developer. Tổng hợp các dự án game 2D/3D, kỹ năng và thông tin liên hệ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: một số extension trình duyệt chèn class/attribute
    // vào <html> trước khi React hydrate (vd: class "mdl-js"), gây hydration mismatch.
    <html lang="vi" data-scroll-behavior="smooth" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <body
        className={`${sans.variable} ${mono.variable} ${display.variable} antialiased`}
        suppressHydrationWarning
      >
        <Navbar />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
