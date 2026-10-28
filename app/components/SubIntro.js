"use client";

import { Children, isValidElement } from "react";
import { usePathname } from "next/navigation";
import { findActiveChild, findActiveGroup, groupHref } from "../config/nav";
import Media from "./Media";
import Reveal from "./Reveal";
import SubTab from "./SubTab";

// 서브페이지 맨 위 — 전체 화면 이미지 위 가운데에 라벨·하위메뉴 이름·서브문구 + 탭.
// 2026-10-28: 스크롤 고정·이미지 확대·문구 교체 효과(PinIntro)를 없애고 처음부터 한 화면에 모두 보인다.
// 글자만 페이지가 열릴 때 라벨·메뉴명 → 서브문구 순서로 살짝 아래에서 올라온다 (Reveal stagger).
// 문구 순서: 제목(+요약) → children으로 넘긴 문단들. 제목이 메뉴 이름과 같으면 요약을 첫 문구로 쓴다.
// 이미지 파일: public/images/visuals/{첫 하위메뉴 경로}.jpg
// tabs를 넘기면 그 탭(페이지 안 섹션)을, 없으면 같은 메뉴의 하위 페이지를 탭으로 보여준다.
// wide면 서브문구 최대 폭을 넓혀 긴 문장도 PC에서 한 줄로 보인다.
// image를 넘기면 그룹 공용 대신 그 이미지를 쓴다 (예: "visuals/certification-organization").
export default function SubIntro({ label, role, supertitle, title, subtitle, tabs, image, wide, children }) {
  const pathname = usePathname();
  const group = findActiveGroup(pathname);
  if (!group) return null;
  const child = findActiveChild(pathname);
  const heading = child?.label ?? group.label;
  const sameAsHeading = (v) => typeof v === "string" && v === heading;

  const slides = [];
  const lead = sameAsHeading(title) ? null : title ?? (sameAsHeading(supertitle) ? null : supertitle);
  if (lead) slides.push({ title: lead, desc: subtitle });
  else if (subtitle) slides.push({ title: subtitle });
  Children.forEach(children, (c) => {
    if (isValidElement(c)) slides.push({ title: c.props.children });
  });

  const key = groupHref(group).slice(1).replace(/\//g, "-");
  const tabItems = tabs ?? (group.children.length > 1 ? group.children : []);

  return (
    <>
      <section className={`pinIntro${wide ? " is-wide" : ""}`} key={pathname}>
        <div className="intro-media">
          <div className="intro-media-inner">
            <Media src={image ?? `visuals/${key}`} label={`${group.label} 상단 비주얼`} ratio="16:9" />
          </div>
          <div className="intro-dim" />
        </div>
  
          <Reveal stagger className="intro-body">
          <div className="intro-label">
            {(label || role) && (
              <span>
                {label}
                {role && <em className="intro-role">{role}</em>}
              </span>
            )}
            <h1>{heading}</h1>
          </div>
  
          {slides.length > 0 && (
            <div className="intro-texts">
              {slides.map((s, i) => (
                <div className="intro-text" key={i}>
                  <h2>{s.title}</h2>
                  {s.desc && <p>{s.desc}</p>}
                </div>
            ))}
          </div>
        )}
        </Reveal>
      </section>
      {tabItems.length > 0 && <SubTab tabs={tabItems} key={`tab-${pathname}`} />}
    </>
  );
}
