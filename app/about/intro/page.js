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
  { title: "심사는 매년 다시 이루어집니다", desc: "매년 자격을 다시 심사하며, 신뢰를 함께 쌓아가는 제도입니다." },
];

export default function AboutIntroPage() {
  return (
    <>
      <SubIntro
        hideTitle
        label="Introduction"
        title="팔라티노 소개"
        // 정의 문장: "팔라티노 = 인증제도"가 아니라 팔라티노 멤버스 = 자격 (2026-10-19 피드백)
        subtitle="팔라티노 멤버스는 5년 이상 한 이름으로 한 분야를 지켜온 국내 중소·중견기업 브랜드 가운데, 심사를 통과한 업종별 단 한 곳에 주어지는 명품 K브랜드 자격입니다."
      />

      {/* 탄생배경 — 왼쪽에 엠블럼이 있는 이미지, 비어 있는 오른쪽에 문구. 대표가 "내 이야기"로 읽는 장면으로 (2026-10-19 피드백)
          이름의 유래도 이 섹션 안에, 탄생배경 아래 이어서 (2026-10-20 사용자 요청) */}
      <section className="subSec gray" id="origin">
        <div className="innerWrap">
          <Reveal className="originBanner has-sub">
            {/* 휴대폰(767px 이하)은 세로 이미지로 바꿔 보인다 — 전환은 globals.css 반응형 구역 */}
            <Media className="originBanner-bg is-desktop" src="about/02_origin" label="탄생배경 이미지" ratio="2:1" />
            <Media className="originBanner-bg is-mobile" src="about/02_origin-mobile" label="탄생배경 이미지 (휴대폰)" ratio="4:5" />
            <div className="originBanner-text">
              <p className="containerTitle">탄생배경</p>
              <h2 className="bigCopy">좋은 제품을 만드는 일과,<br />좋은 브랜드로 인정받는 일은 다릅니다.</h2>
              <p className="lead">
                원료 하나, 공정 하나를 타협하지 않고 지켜온 시간. 그런데 고객은 그 시간을 보지 못합니다. 광고비가 큰 브랜드가 먼저 보이고, 수십 년의 기준은 &quot;중소기업 제품&quot;이라는 한마디에 묻힙니다. 품질은 이미 증명하셨습니다. 필요한 것은, 그것을 증명해 줄 이름입니다.
              </p>
              <div className="originBanner-sub">
                <p className="containerTitle">이름의 유래</p>
                <h3>작은 언덕에서, 세계로.</h3>
                <p>
                  팔라티노(Palatino)는 로마의 일곱 언덕 중 하나에서 왔습니다. 전설 속 로마가 처음 시작된 곳이자, &apos;궁전(palace)&apos;이라는 말이 태어난 곳입니다.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 철학 — 왼쪽 타이틀(고정) + 오른쪽 세로 아코디언 */}
      <section className="subSec fullH" id="philosophy">
        <div className="innerWrap splitSec">
          <Reveal className="splitHead">
            <p className="containerTitle">철학</p>
            <h2 className="bigCopy">팔라티노 멤버스의<br />세 가지 원칙.</h2>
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
