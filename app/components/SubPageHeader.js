"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { findActiveChild } from "../config/nav";
import Media from "./Media";

export default function SubPageHeader({ label, supertitle, title, subtitle, hideBanner, children, centered }) {
  const pathname = usePathname();
  const child = findActiveChild(pathname);
  const textRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [bannerKey, setBannerKey] = useState(0);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  // pathname 변경 시 애니메이션 재실행을 위해 key 증가
  useEffect(() => { setBannerKey(k => k + 1); }, [pathname]);

  return (
    <>
      {(label || title || subtitle) && (
        <div className="sub-page-header">
          <div className={`wrap sub-page-header-inner${visible ? " visible" : ""}${centered ? " centered" : ""}`} ref={textRef}>
            {label && <div className="label">{label}</div>}
            {supertitle && <div className="supertitle">{supertitle}</div>}
            {title && <div className="title">{title}</div>}
            {subtitle && <p className="subtitle">{subtitle}</p>}
            {children}
          </div>
        </div>
      )}
      {!hideBanner && child && (
        <div className="sub-banner">
          <Media
            key={bannerKey}
            className="ph"
            src={`banners/${child.href.slice(1).replace(/\//g, "-")}`}
            label={`${child.label} 서브 배너`}
            ratio="1920×300"
          />
        </div>
      )}
    </>
  );
}
