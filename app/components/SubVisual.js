"use client";

import { usePathname } from "next/navigation";
import { findActiveChild, findActiveGroup, groupHref } from "../config/nav";
import Media from "./Media";
import SplitLines from "./SplitLines";
import SubTab from "./SubTab";

// 서브페이지 상단 비주얼 + 탭 — 이미지 파일: public/images/visuals/{첫 하위메뉴 경로}.jpg
// tabs를 넘기면 그 탭(페이지 안 섹션)을, 없으면 같은 메뉴의 하위 페이지를 탭으로 보여준다.
export default function SubVisual({ tabs }) {
  const pathname = usePathname();
  const group = findActiveGroup(pathname);
  if (!group) return null;
  const child = findActiveChild(pathname);
  const key = groupHref(group).slice(1).replace(/\//g, "-");
  const tabItems = tabs ?? (group.children.length > 1 ? group.children : []);

  return (
    <>
      <header className="subVisual">
        <Media className="frame" src={`visuals/${key}`} label={`${group.label} 상단 비주얼`} ratio="16:6">
          <span className="veil" />
        </Media>
        <div className="innerWrap">
          <p className="loc">
            Home &nbsp;/&nbsp; {group.label}
            {child && child.label !== group.label && <> &nbsp;/&nbsp; {child.label}</>}
          </p>
          <SplitLines as="h1" lines={[group.label]} onLoad delay={0.2} key={pathname} />
        </div>
      </header>
      {tabItems.length > 0 && <SubTab tabs={tabItems} key={pathname} />}
    </>
  );
}
