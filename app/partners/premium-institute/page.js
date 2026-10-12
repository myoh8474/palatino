import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import ScrollZoom from "../../components/ScrollZoom";
import PartnerContactBand from "../../components/PartnerContactBand";
import Media from "../../components/Media";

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
              <Media src="partners/premium-institute/02_about" label="기관 소개 이미지" ratio="4:3" />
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
                <Media className="feature-img ph" src="partners/premium-institute/03_feature-1" label="업종별 자문단" ratio="4:3" />
                <div className="feature-body">
                  <div className="n">01</div>
                  <div className="t">업종별 전문 자문단 운영</div>
                </div>
              </div>
              <div className="feature-cell">
                <Media className="feature-img ph" src="partners/premium-institute/03_feature-2" label="평가 기준 설계" ratio="4:3" />
                <div className="feature-body">
                  <div className="n">02</div>
                  <div className="t">정량·정성 평가 기준 동시 설계</div>
                </div>
              </div>
              <div className="feature-cell">
                <Media className="feature-img ph" src="partners/premium-institute/03_feature-3" label="기준 재검토" ratio="4:3" />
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
                <Media className="feature-img ph" src="partners/premium-institute/04_activity-1" label="평가 기준 연구" ratio="4:3" />
                <div className="feature-body">
                  <div className="n">01</div>
                  <div className="t">프리미엄 브랜드 평가 기준 연구·개발</div>
                </div>
              </div>
              <div className="feature-cell">
                <Media className="feature-img ph" src="partners/premium-institute/04_activity-2" label="심사위원단 운영" ratio="4:3" />
                <div className="feature-body">
                  <div className="n">02</div>
                  <div className="t">업종별 심사위원단 구성 및 운영</div>
                </div>
              </div>
              <div className="feature-cell">
                <Media className="feature-img ph" src="partners/premium-institute/04_activity-3" label="사후 관리" ratio="4:3" />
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
