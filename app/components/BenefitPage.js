// 혜택 페이지 공통 구성 — 풀스크린 히어로 → 소개(혜택 원형 목록) → 혜택별 풀스크린 섹션 스택.
// benefits: [{ num, title, desc }] / 이미지: public/images/{imgBase}/{num}.jpg, 히어로는 {heroSrc}.jpg
// intro(선택): 소개 제목 아래 설명 문단, note(선택): 원형 목록 아래 작은 안내
import Media from "./Media";
import StickyStack, { StackJump } from "./motion/StickyStack";

export default function BenefitPage({ cate, heading, lead, intro, note, benefits, imgBase, heroSrc, children }) {
  return (
    <>
      <section className="stackHero">
        <Media className="bg" src={heroSrc} label={`${heading} 상단 비주얼`} ratio="16:9" />
        <div className="txt">
          <p className="cate">{cate}</p>
          <h1>{heading}</h1>
        </div>
      </section>

      <StickyStack>
        <section className="stackIntro">
          <div className="inner">
            <h2>{lead}</h2>
            {intro && <p className="stackIntro-desc">{intro}</p>}
            <ul className="circleList">
              {benefits.map((b, i) => (
                <li key={b.num}>
                  <StackJump to={`b${i + 1}`}>{b.title}</StackJump>
                </li>
              ))}
            </ul>
            {note && <p className="stackIntro-note">{note}</p>}
          </div>
        </section>

        {benefits.map((b, i) => (
          <section className="stackSec" id={`b${i + 1}`} key={b.num}>
            <Media className="bg" src={`${imgBase}/${b.num}`} label={`혜택 ${b.num} 배경`} ratio="16:9" />
            <div className="stackWrap">
              <strong className="bigWord top" aria-hidden="true">Benefit</strong>
              <div className="stackCard">
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
              <strong className="bigWord bottom" aria-hidden="true">{b.num}</strong>
            </div>
          </section>
        ))}
      </StickyStack>

      {children}
    </>
  );
}
