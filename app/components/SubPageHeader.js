"use client";

import { usePathname } from "next/navigation";
import { findActiveChild } from "../config/nav";
import Media from "./Media";
import Reveal from "./Reveal";

// 서브페이지 첫 섹션 — 왼쪽 라벨, 오른쪽 큰 제목 + 요약. hideBanner가 아니면 아래에 와이드 이미지.
export default function SubPageHeader({ label, supertitle, title, subtitle, hideBanner, children }) {
  const pathname = usePathname();
  const child = findActiveChild(pathname);

  return (
    <section className="subSec">
      <div className="innerWrap">
        <Reveal className="subHead">
          <div>{label && <p className="containerTitle font-inter">{label}</p>}</div>
          <div>
            {supertitle && <p className="superTitle">{supertitle}</p>}
            {title && <h2 className="bigCopy">{title}</h2>}
            {subtitle && <p className="lead">{subtitle}</p>}
            {children}
          </div>
        </Reveal>
        {!hideBanner && child && (
          <Reveal>
            <Media
              className="wideThumb"
              src={`banners/${child.href.slice(1).replace(/\//g, "-")}`}
              label={`${child.label} 서브 배너`}
              ratio="21:9"
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}
