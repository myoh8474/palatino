"use client";

import { Children, isValidElement } from "react";
import { usePathname } from "next/navigation";
import { findActiveChild, findActiveGroup, groupHref } from "../config/nav";
import Media from "./Media";
import PinIntro from "./motion/PinIntro";
import SubTab from "./SubTab";

// 서브페이지 맨 위 — 고정 인트로(PinIntro) + 탭.
// 문구 순서: 제목(+요약) → children으로 넘긴 문단들. 제목이 메뉴 이름과 같으면 요약을 첫 문구로 쓴다.
// 이미지 파일: public/images/visuals/{첫 하위메뉴 경로}.jpg
// tabs를 넘기면 그 탭(페이지 안 섹션)을, 없으면 같은 메뉴의 하위 페이지를 탭으로 보여준다.
// image를 넘기면 그룹 공용 대신 그 이미지를 쓴다 (예: "visuals/certification-organization").
// hideTitle이면 상단 타이틀(라벨 + 페이지명)이 스크롤할 때 작아져 남지 않고 사라진다.
export default function SubIntro({ label, role, supertitle, title, subtitle, tabs, image, hideTitle, children }) {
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
      <PinIntro
        key={pathname}
        label={label}
        role={role}
        heading={heading}
        slides={slides}
        hideTitle={hideTitle}
        media={<Media src={image ?? `visuals/${key}`} label={`${group.label} 상단 비주얼`} ratio="16:9" />}
      />
      {tabItems.length > 0 && <SubTab tabs={tabItems} key={`tab-${pathname}`} />}
    </>
  );
}
