import Media from "./Media";
import Reveal from "./Reveal";

const STEPS = [
  { who: "팔라티노", val: "심사·선정 완료", img: "팔라티노 심사 장면" },
  { who: "기업회원", val: "업종 대표 브랜드 자격 획득", img: "기업 대표 브랜드" },
  { who: "팔라티노 클럽", val: "선정된 기업을 만나는 확신", img: "소비자 브랜드 경험" },
];

export default function CycleInfographic() {
  return (
    <Reveal stagger className="cardGrid">
      {STEPS.map((s, i) => (
        <div className="card" key={s.who}>
          <Media className="thumb" src={`about/cycle-${i + 1}`} label={s.img} ratio="4:3" />
          <p className="cat">{s.who}</p>
          <h4>{s.val}</h4>
        </div>
      ))}
    </Reveal>
  );
}
