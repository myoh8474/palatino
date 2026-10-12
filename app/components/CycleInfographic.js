import Media from "./Media";
import Reveal from "./Reveal";

// desc는 사이트 안의 기존 문구(인증 기준 4영역, 혜택 설명)를 바탕으로 쓴 초안 — 확정 전 검토 필요
const STEPS = [
  { who: "팔라티노", val: "심사·선정 완료", desc: "품질·경영 철학·시장 신뢰·지속가능성을 심사해 업종별 단 하나의 브랜드를 선정합니다.", img: "팔라티노 심사 장면" },
  { who: "기업회원", val: "업종 대표 브랜드 자격 획득", desc: "선정된 기업은 업종을 대표하는 지위와 탑브랜드협회 회원 자격을 얻습니다.", img: "기업 대표 브랜드" },
  { who: "팔라티노 클럽", val: "선정된 기업을 만나는 확신", desc: "기준을 통과한 브랜드만 만나기에, 조사하는 시간과 실패할 위험이 줄어듭니다.", img: "소비자 브랜드 경험" },
];

export default function CycleInfographic() {
  return (
    <Reveal stagger className="cardGrid">
      {STEPS.map((s, i) => (
        <div className="card" key={s.who}>
          <Media className="thumb" src={`about/cycle-${i + 1}`} label={s.img} ratio="4:3" />
          <p className="cat">{s.who}</p>
          <h4>{s.val}</h4>
          <p>{s.desc}</p>
        </div>
      ))}
    </Reveal>
  );
}
