import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";

export const metadata = { title: "팔라티노 소개 | 팔라티노 멤버스" };

export default function AboutIntroPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Introduction"
        title="팔라티노 소개"
        subtitle="선택받은 브랜드와, 선택의 기준을 아는 사람들을 위한 인증제도입니다."
      />

      <section>
        <div className="wrap split">
          <div className="ph">
            <svg viewBox="0 0 24 24" fill="none" stroke="#68635A" strokeWidth="1">
              <rect x="3" y="5" width="18" height="14" rx="1" />
              <circle cx="8.5" cy="10.5" r="1.5" />
              <path d="M21 15l-5-4-4 3-3-2-6 5" />
            </svg>
          </div>
          <div className="copy">
            <div className="sec-eyebrow">탄생배경</div>
            <h2 className="sec-title">왜 팔라티노가 필요했는가</h2>
            <p>
              제품력은 충분한데, 그걸 시장에 설명할 기회를 갖지 못한 기업들이 있었습니다. 수많은
              광고 속에서 무엇을 골라야 할지 지친 소비자들도 있었습니다. 팔라티노는 이 두 가지
              필요가 만나는 지점에서 시작됐습니다.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-eyebrow">철학</div>
          <h2 className="sec-title">팔라티노의 원칙·기준</h2>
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
                인증은 곧 업종을 대표하는 지위이며, 혜택은 그 지위에서 파생됩니다.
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
      </section>

      <section>
        <div className="wrap manifesto">
          <div className="sec-eyebrow" style={{ textAlign: "center" }}>
            팔라티노란 무엇인가
          </div>
          <p>
            팔라티노는 국내 중소·중견기업 브랜드를 대상으로
            <br />
            품격과 경영 철학을 심사하는 인증제도이며,
            <br />
            이 심사를 통과해 업종별 단 하나로 인증된 기업을
            <br />
            팔라티노 멤버스라 부릅니다.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-eyebrow">인증에서 시작되는 흐름</div>
          <h2 className="sec-title">신뢰는 이렇게 만들어집니다</h2>
          <div className="flow">
            <div className="flow-node">
              <div className="who">팔라티노</div>
              <div className="val">
                엄격한 심사로
                <br />
                인증을 완료
              </div>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-node">
              <div className="who">기업멤버스</div>
              <div className="val">
                업종 대표
                <br />
                브랜드 자격 획득
              </div>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-node">
              <div className="who">개인멤버스</div>
              <div className="val">
                인증된 기업을
                <br />
                만나는 확신
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
