import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import SubSec from "../../components/SubSec";
import CycleInfographic from "../../components/CycleInfographic";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";

export const metadata = { title: "팔라티노 소개 | 팔라티노 멤버스" };

const TABS = [
  { href: "#origin", label: "탄생배경" },
  { href: "#philosophy", label: "철학" },
  { href: "#flow", label: "선정에서 시작되는 흐름" },
];

const PILLARS = [
  { stance: <>심사를 통과해야만<br />들어올 수 있습니다</>, note: "누구나 가입하는 조직이 아니라, 심사를 통과한 기업만 자리를 얻습니다." },
  { stance: <>가입이 아니라,<br />지위를 얻습니다</>, note: "선정은 곧 업종을 대표하는 지위이며, 혜택은 그 지위에서 파생됩니다." },
  { stance: <>인증은 매년<br />다시 이루어집니다</>, note: "매년 자격을 다시 심사하며, 신뢰를 함께 쌓아가는 제도입니다." },
];

export default function AboutIntroPage() {
  return (
    <>
      <SubVisual tabs={TABS} />
      <SubPageHeader
        label="Introduction"
        title="팔라티노 소개"
        subtitle="팔라티노는 국내 중소·중견기업 브랜드를 대상으로 품격과 경영 철학을 심사하는 인증제도이며, 이 심사를 통과해 업종별 단 하나로 인증된 기업을 팔라티노 멤버스라 부릅니다."
        hideBanner
      />

      <SubSec
        id="origin"
        gray
        label="탄생배경"
        title="왜 팔라티노가 필요했는가"
        lead="제품력은 충분한데, 그걸 시장에 설명할 기회를 갖지 못한 기업들이 있었습니다. 어디서 어떤 브랜드를 선택해야 할지 기준을 찾지 못한 소비자들도 있었습니다. 팔라티노는 이 두 가지 필요가 만나는 지점에서 시작됐습니다."
      >
        <Reveal>
          <Media className="wideThumb" src="about/02_origin" label="탄생배경 이미지" ratio="21:9" />
        </Reveal>
      </SubSec>

      <SubSec id="philosophy" label="철학" title="팔라티노의 원칙·기준">
        <Reveal stagger className="cardGrid">
          {PILLARS.map((p, i) => (
            <div className="infoBox" key={i}>
              <span className="num">0{i + 1}</span>
              <h4>{p.stance}</h4>
              <p>{p.note}</p>
            </div>
          ))}
        </Reveal>
      </SubSec>

      <SubSec id="flow" gray label="선정에서 시작되는 흐름" title="신뢰는 이렇게 만들어집니다">
        <CycleInfographic />
      </SubSec>
    </>
  );
}
