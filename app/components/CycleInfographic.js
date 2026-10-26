import Media from "./Media";
import Reveal from "./Reveal";
import { Emph } from "./emphasis";

// val은 2026-10-26 기획 피드백 문구({중괄호}는 강조 글자). 2단계 desc의 협회 이름도 "대한민국 탑브랜드협회"로.
// who·val은 2026-10-19 피드백 문구. 1단계는 실제 주관 조직을 주어로, 3단계는 소비자 혜택이 아니라 기업이 얻는 고객 접점으로.
// desc는 사이트 안의 기존 문구(심사 기준 4영역, 혜택 설명)를 바탕으로 쓴 초안 — 확정 전 검토 필요
const STEPS = [
  { who: "심사·선정", val: "{한국 프리미엄브랜드 진흥원}과 {한국경제인협회}가 업종별 단 한 곳을 선정합니다.", desc: "철학·프리미엄·고유성·시장신뢰 4개 항목(100점)으로 심사해 업종별 단 하나의 브랜드를 선정합니다.", img: "심사 장면" },
  { who: "팔라티노 멤버스", val: "업종 대표 브랜드의 지위와 {대한민국 탑브랜드협회} 회원자격이 주어집니다.", desc: "선정된 브랜드는 업종을 대표하는 이름과 대한민국 탑브랜드협회 회원 자격을 얻습니다.", img: "기업 대표 브랜드" },
  { who: "팔라티노 플랫폼", val: "업종별 대한민국 탑브랜드들만 모인 곳에서, {고객이 신뢰}하며 당신의 기업을 찾습니다.", desc: "브랜드 스토리가 매거진과 팔라티노 플랫폼에 게재되어, 플랫폼의 개인회원에게 소개됩니다.", img: "플랫폼에서 만나는 브랜드" },
];

export default function CycleInfographic() {
  return (
    <Reveal stagger className="cardGrid">
      {STEPS.map((s, i) => (
        <div className="card" key={s.who}>
          <Media className="thumb" src={`about/cycle-${i + 1}`} label={s.img} ratio="4:3" />
          <p className="cat">{s.who}</p>
          <h4><Emph text={s.val} /></h4>
          <p>{s.desc}</p>
        </div>
      ))}
    </Reveal>
  );
}
