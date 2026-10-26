// 혜택 페이지 공통 구성 — 풀스크린 히어로 → 소개(혜택 원형 목록 또는 벤 다이어그램) → 혜택별 풀스크린 섹션 스택.
// benefits: [{ num, title, desc, cta? }] / 이미지: public/images/{imgBase}/{num}.jpg, 히어로는 {heroSrc}.jpg
//   desc의 "\n"은 줄바꿈, "\n\n"은 문단 나눔. cta: { label, href } — href가 비어 있으면 누를 수 없는 버튼
// heroSub(선택): 히어로 제목 아래 문구 / heroCta(선택): 히어로 버튼 { label, href }
// intro(선택): 소개 제목 아래 설명 문단(문자열이면 "\n" 줄바꿈), note(선택): 목록 아래 작은 안내
// venn(선택): 원형 목록 대신 두 원이 겹치는 그림 { left:{label,to?}, center:{label,to?}, right:{label,to?} } — to는 혜택 섹션 번호(1부터)
import Media from "./Media";
import StickyStack, { StackJump } from "./motion/StickyStack";

function Lines({ text }) {
  if (typeof text !== "string") return text;
  return text.split("\n").map((line, i, arr) => (
    <span key={i}>
      {line}
      {i < arr.length - 1 && <br />}
    </span>
  ));
}

function Paras({ text }) {
  return String(text)
    .split("\n\n")
    .map((para, i) => (
      <p key={i}>
        <Lines text={para} />
      </p>
    ));
}

function Cta({ cta, className = "" }) {
  if (!cta) return null;
  return cta.href ? (
    <a className={`btn btn-primary stackCta ${className}`} href={cta.href} target="_blank" rel="noopener noreferrer">
      {cta.label}
    </a>
  ) : (
    // 주소 확정 전 — 누를 수 없음 (app/config/links.js)
    <span className={`btn btn-primary stackCta is-disabled ${className}`} aria-disabled="true" title="주소 준비 중">
      {cta.label}
    </span>
  );
}

function VennLabel({ item, className }) {
  if (!item) return null;
  return item.to ? (
    <StackJump to={`b${item.to}`}>
      <span className={className}>{item.label}</span>
    </StackJump>
  ) : (
    <span className={className}>{item.label}</span>
  );
}

export default function BenefitPage({ cate, heading, heroSub, heroCta, lead, intro, note, venn, benefits, imgBase, heroSrc, children }) {
  return (
    <>
      <section className="stackHero">
        <Media className="bg" src={heroSrc} label={`${heading} 상단 비주얼`} ratio="16:9" />
        <div className="txt">
          <p className="cate">{cate}</p>
          <h1>{heading}</h1>
          {heroSub && (
            <p className="stackHero-sub">
              <Lines text={heroSub} />
            </p>
          )}
          <Cta cta={heroCta} className="stackHero-cta" />
        </div>
      </section>

      <StickyStack>
        <section className="stackIntro">
          <div className="inner">
            <h2>
              <Lines text={lead} />
            </h2>
            {intro && (
              <p className="stackIntro-desc">
                <Lines text={intro} />
              </p>
            )}
            {venn ? (
              <div className="venn" role="group" aria-label="팔라티노 멤버스·플랫폼·클럽 관계">
                <span className="venn-circle is-left" aria-hidden="true" />
                <span className="venn-circle is-right" aria-hidden="true" />
                {/* 겹친 곳(교집합) 채우기: 왼쪽 원 모양 안에 오른쪽 원을 넣어 겹친 부분만 보이게 */}
                <span className="venn-overlap" aria-hidden="true"><span /></span>
                <VennLabel item={venn.left} className="venn-label is-left" />
                <VennLabel item={venn.center} className="venn-label is-center" />
                <VennLabel item={venn.right} className="venn-label is-right" />
              </div>
            ) : (
              <ul className="circleList">
                {benefits.map((b, i) => (
                  <li key={b.num}>
                    <StackJump to={`b${i + 1}`}>{b.title}</StackJump>
                  </li>
                ))}
              </ul>
            )}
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
                <Paras text={b.desc} />
                <Cta cta={b.cta} />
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
