import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import MobileDock from "./components/MobileDock";
import GridOverlay from "./components/GridOverlay";
import SmoothScroll from "./components/motion/SmoothScroll";
import SiteOnly from "./components/SiteOnly";
import { SITE_NAME, SITE_URL, pageMeta, verificationMeta } from "./config/seo";

// 검색엔진·공유 기본값 (app/config/seo.js). 페이지마다 pageMeta()로 제목·설명·대표 주소를 덮어쓴다.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({ title: SITE_NAME }),
  applicationName: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  ...verificationMeta(),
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
        <SiteOnly>
          <SmoothScroll />
          <Header />
        </SiteOnly>
        {children}
        <SiteOnly>
          <Footer />
          <ScrollToTop />
          <MobileDock />
          <GridOverlay />
        </SiteOnly>
      </body>
    </html>
  );
}
