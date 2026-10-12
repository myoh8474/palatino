import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import MobileDock from "./components/MobileDock";
import GridOverlay from "./components/GridOverlay";
import SmoothScroll from "./components/motion/SmoothScroll";

export const metadata = {
  title: "팔라티노 멤버스",
  description: "품격은 스스로 증명하지 않습니다. 팔라티노가 증명합니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.css"
        />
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
