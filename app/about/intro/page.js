import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import CycleInfographic from "../../components/CycleInfographic";
import Reveal from "../../components/Reveal";
import ScrollZoom from "../../components/ScrollZoom";

export const metadata = { title: "팔라티노 소개 | 팔라티노 멤버스" };

export default function AboutIntroPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Introduction"
        title="팔라티노 소개"
        subtitle={<>팔라티노는 국내 중소·중견기업 브랜드를 대상으로 품격과 경영 철학을 심사하는 인증제도이며,<br />이 심사를 통과해 업종별 단 하나로 인증된 기업을 팔라티노 멤버스라 부릅니다.</>}
      />

      <section>
        <Reveal>
          <div className="wrap split">
            <ScrollZoom className="ph">
              <svg viewBox="0 0 24 24" fill="none" stroke="#68635A" strokeWidth="1">
                <rect x="3" y="5" width="18" height="14" rx="1" />
                <circle cx="8.5" cy="10.5" r="1.5" />
                <path d="M21 15l-5-4-4 3-3-2-6 5" />
              </svg>
            </ScrollZoom>
            <div className="copy">
              <div className="sec-eyebrow">탄생배경</div>
              <h2 className="sec-title">왜 팔라티노가 필요했는가</h2>
              <p>
                제품력은 충분한데, 그걸 시장에 설명할 기회를 갖지 못한 기업들이 있었습니다. 어디서
                어떤 브랜드를 선택해야 할지 기준을 찾지 못한 소비자들도 있었습니다. 팔라티노는 이
                두 가지 필요가 만나는 지점에서 시작됐습니다.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <div className="wrap">
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>철학</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>팔라티노의 원칙·기준</h2>
            <div className="pillars">
              <div className="pillar">
                <div className="num">01</div>
                <div className="stance">
                  심사를 통과해야만
                  <br />
                  들어올 수 있습니다
                </div>
                <div className="note">
                  누구나 가입하는 조직이 아니라, 심사를 통과한 기업만 자리를 얻습니다.
                </div>
              </div>
              <div className="pillar">
                <div className="num">02</div>
                <div className="stance">
                  가입이 아니라,
                  <br />
                  지위를 얻습니다
                </div>
                <div className="note">
                  선정은 곧 업종을 대표하는 지위이며, 혜택은 그 지위에서 파생됩니다.
                </div>
              </div>
              <div className="pillar">
                <div className="num">03</div>
                <div className="stance">
                  인증은 매년
                  <br />
                  다시 이루어집니다
                </div>
                <div className="note">매년 자격을 다시 심사하며, 신뢰를 함께 쌓아가는 제도입니다.</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section>
        <Reveal>
          <div className="wrap">
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>선정에서 시작되는 흐름</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>신뢰는 이렇게 만들어집니다</h2>
            <CycleInfographic />
          </div>
        </Reveal>
      </section>
    </>
  );
}
