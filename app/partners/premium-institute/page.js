import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import ScrollZoom from "../../components/ScrollZoom";
import PartnerContactBand from "../../components/PartnerContactBand";

export const metadata = { title: "한국프리미엄브랜드진흥원 | 팔라티노 멤버스" };

export default function PremiumInstitutePage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Partners"
        supertitle="한국프리미엄브랜드진흥원"
        title="인증 기준의 설계자"
        subtitle="팔라티노 인증의 심사 기준과 절차를 설계하고, 심사 운영·회원 관리·브랜드 콘텐츠를 구체화합니다."
      />
      <section>
        <Reveal>
          <div className="wrap split">
            <ScrollZoom className="ph">
              <svg viewBox="0 0 24 24" fill="none" stroke="#68635A" strokeWidth="1">
                <path d="M4 21V8l8-5 8 5v13" />
                <path d="M9 21v-6h6v6" />
              </svg>
            </ScrollZoom>
            <div className="copy">
              <div className="sec-eyebrow">기관 소개</div>
              <h2 className="sec-title">심사 운영과 사업 실행을<br />담당합니다</h2>
              <p>
                팔라티노 멤버스의 사업 주관 및 실행 조직입니다. 심사 운영, 회원 관리, 브랜드 콘텐츠,
                프로모션 운영을 구체화합니다.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
      <section>
        <Reveal>
          <div className="wrap">
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>주요 특징</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>다른 기관과 다른 점</h2>
            <div className="feature-row">
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 업종별 자문단 · 4:3</span></div>
                <div className="feature-body">
                  <div className="n">01</div>
                  <div className="t">업종별 전문 자문단 운영</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 평가 기준 설계 · 4:3</span></div>
                <div className="feature-body">
                  <div className="n">02</div>
                  <div className="t">정량·정성 평가 기준 동시 설계</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 기준 재검토 · 4:3</span></div>
                <div className="feature-body">
                  <div className="n">03</div>
                  <div className="t">매년 기준 재검토·갱신</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      <section>
        <Reveal>
          <div className="wrap">
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>하고 있는 일</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>주요 활동</h2>
            <div className="feature-row">
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 평가 기준 연구 · 4:3</span></div>
                <div className="feature-body">
                  <div className="n">01</div>
                  <div className="t">프리미엄 브랜드 평가 기준 연구·개발</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 심사위원단 운영 · 4:3</span></div>
                <div className="feature-body">
                  <div className="n">02</div>
                  <div className="t">업종별 심사위원단 구성 및 운영</div>
                </div>
              </div>
              <div className="feature-cell">
                <div className="feature-img ph"><span>[이미지] 사후 관리 · 4:3</span></div>
                <div className="feature-body">
                  <div className="n">03</div>
                  <div className="t">인증 기업 사후 관리 및 갱신 심사</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      <PartnerContactBand
        orgName="한국프리미엄브랜드진흥원"
        desc="심사 기준·절차 및 사업 협력에 관해 문의하세요."
        contact="홍길동 팀장"
        email="info@kpbi.or.kr"
        phone="02-000-0000"
      />
    </>
  );
}
