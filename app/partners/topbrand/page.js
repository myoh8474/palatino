import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import ScrollZoom from "../../components/ScrollZoom";
import PartnerContactBand from "../../components/PartnerContactBand";

export const metadata = { title: "탑브랜드협회 | 팔라티노 멤버스" };

export default function TopbrandPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Partners"
        title="탑브랜드협회"
        subtitle="탑브랜드 기업 대표들의 모임이자 팔라티노 멤버스 프로젝트의 주최 조직입니다."
      >
        <p className="subtitle">팔라티노의 기준으로 선정된 기업에 한해 탑브랜드협회 회원사 자격이 부여됩니다.</p>
        <p className="subtitle">협회는 K브랜드로 결집한 기업들이 함께 교류하고 시장을 넓혀가는 기반을 제공합니다.</p>
      </SubPageHeader>

      <section>
        <Reveal>
          <div className="wrap split">
            <ScrollZoom className="ph">
              <svg viewBox="0 0 24 24" fill="none" stroke="#68635A" strokeWidth="1">
                <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3z" />
              </svg>
            </ScrollZoom>
            <div className="copy">
              <div className="sec-eyebrow">기관 소개</div>
              <h2 className="sec-title">기업 대표들이 함께 만드는<br />K브랜드 네트워크</h2>
              <p>
                팔라티노 멤버스 프로젝트를 주최하는 조직으로, 탑브랜드 대표들이 함께 모여 경영
                경험을 나누고 코마케팅과 제휴를 전개합니다.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>주요 특징</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>다른 기관과 다른 점</h2>
            <div className="feature-row">
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 프로젝트 주최 · 4:3</span></div>
                <div className="feature-body">
                  <div className="t">K브랜드 결집의 취지를 제시하는 주최 조직</div>
                  <div className="d">개별 기업의 경쟁이 아닌, K브랜드 전체의 신뢰를 높이는 방향을 이끕니다.</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 경영 교류 · 4:3</span></div>
                <div className="feature-body">
                  <div className="t">업종을 넘나드는 대표자 교류와 공동 활동</div>
                  <div className="d">같은 목표를 가진 대표자들이 모여 경험을 나누고 함께 행동합니다.</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 코마케팅 · 4:3</span></div>
                <div className="feature-body">
                  <div className="t">회원사 간 코마케팅·제휴 기회 연결</div>
                  <div className="d">업종이 달라도 소비자를 공유하는 구조를 만들어갑니다.</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>하고 있는 일</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>주요 활동</h2>
            <div className="feature-row">
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 프로젝트 운영 · 4:3</span></div>
                <div className="feature-body">
                  <div className="t">팔라티노 멤버스 프로젝트 주최·운영</div>
                  <div className="d">인증 기준 설계부터 선정, 홍보까지 전체 프로젝트를 총괄합니다.</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 교류회 · 4:3</span></div>
                <div className="feature-body">
                  <div className="t">회원사 대표자 교류회 분기 1회 운영</div>
                  <div className="d">분기마다 회원사 대표자가 모여 현안을 논의하고 관계를 심화합니다.</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 코마케팅 제안 · 4:3</span></div>
                <div className="feature-body">
                  <div className="t">클럽 회원 대상 회원사 노출·코마케팅 제안</div>
                  <div className="d">클럽 회원의 소비 여정 안에서 회원사가 자연스럽게 연결됩니다.</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PartnerContactBand
        orgName="탑브랜드협회"
        desc="협회 가입 및 프로젝트 참여에 관해 문의하세요."
        contact="홍길동 팀장"
        email="info@topbrand.or.kr"
        phone="02-000-0000"
      />
    </>
  );
}
