import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import CycleInfographic from "../../components/CycleInfographic";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import Accordion from "../../components/motion/Accordion";

export const metadata = { title: "팔라티노 소개 | 팔라티노 멤버스" };

const PILLARS = [
  { title: "심사를 통과해야만 들어올 수 있습니다", desc: "누구나 가입하는 조직이 아니라, 심사를 통과한 기업만 자리를 얻습니다." },
  { title: "가입이 아니라, 지위를 얻습니다", desc: "선정은 곧 업종을 대표하는 지위이며, 혜택은 그 지위에서 파생됩니다." },
  { title: "인증은 매년 다시 이루어집니다", desc: "매년 자격을 다시 심사하며, 신뢰를 함께 쌓아가는 제도입니다." },
];

export default function AboutIntroPage() {
  return (
    <>
      <SubIntro
        hideTitle
        label="Introduction"
        title="팔라티노 소개"
        subtitle="팔라티노는 국내 중소·중견기업 브랜드를 대상으로 품격과 경영 철학을 심사하는 인증제도이며, 이 심사를 통과해 업종별 단 하나로 인증된 기업을 팔라티노 멤버스라 부릅니다."
      />

      {/* 탄생배경 — 왼쪽에 엠블럼이 있는 이미지, 비어 있는 오른쪽에 문구 */}
      <section className="subSec gray" id="origin">
        <div className="innerWrap">
          <Reveal className="originBanner">
            <Media className="originBanner-bg" src="about/02_origin" label="탄생배경 이미지" ratio="2:1" />
            <div className="originBanner-text">
              <p className="containerTitle">탄생배경</p>
              <h2 className="bigCopy">왜 팔라티노가 필요했는가</h2>
              <p className="lead">
                제품력은 충분한데, 그걸 시장에 설명할 기회를 갖지 못한 기업들이 있었습니다. 어디서 어떤 브랜드를 선택해야 할지 기준을 찾지 못한 소비자들도 있었습니다. 팔라티노는 이 두 가지 필요가 만나는 지점에서 시작됐습니다.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 철학 — 왼쪽 타이틀(고정) + 오른쪽 세로 아코디언 */}
      <section className="subSec fullH" id="philosophy">
        <div className="innerWrap splitSec">
          <Reveal className="splitHead">
            <p className="containerTitle">철학</p>
            <h2 className="bigCopy">팔라티노의 원칙·기준</h2>
          </Reveal>
          <Reveal>
            <Accordion items={PILLARS} showAll />
          </Reveal>
        </div>
      </section>

      <SubSec id="flow" gray center label="선정에서 시작되는 흐름" title="신뢰는 이렇게 만들어집니다">
        <CycleInfographic />
      </SubSec>
    </>
  );
}
