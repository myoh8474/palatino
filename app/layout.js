import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import MobileDock from "./components/MobileDock";
import GridOverlay from "./components/GridOverlay";
import SmoothScroll from "./components/motion/SmoothScroll";

export const metadata = {
  title: "팔라티노 멤버스",
  description: "업종마다, 단 하나의 자리. 그 이름, 팔라티노 멤버스.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/static/woff2/SUIT.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@400;500;600;700;800&display=swap" />
      </head>
      <body>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
        <MobileDock />
        <GridOverlay />
      </body>
    </html>
  );
}
