import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";

export const metadata = { title: "한국프리미엄브랜드진흥원 | 팔라티노 멤버스" };

export default function PremiumInstitutePage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Partners"
        supertitle="한국프리미엄브랜드진흥원"
        title="인증 기준의 설계자"
        subtitle="팔라티노 인증의 심사 기준과 절차를 설계하고, 인증위원회 구성과 평가 항목의 객관성을 책임집니다."
      />
      <section>
        <div className="wrap split">
          <div className="ph">
            <svg viewBox="0 0 24 24" fill="none" stroke="#68635A" strokeWidth="1">
              <path d="M4 21V8l8-5 8 5v13" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </div>
          <div className="copy">
            <div className="sec-eyebrow">기관 소개</div>
            <h2 className="sec-title">프리미엄 브랜드의 기준을 연구합니다</h2>
            <p>
              국내 프리미엄·명품 시장의 기준을 연구하고, 중소·중견기업 브랜드가 갖춰야 할 품격과
              경쟁력을 정의하는 기관입니다. 팔라티노 인증 체계의 심사 기준 설계를 담당합니다.
            </p>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-eyebrow">주요 특징</div>
          <h2 className="sec-title">다른 기관과 다른 점</h2>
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
      </section>
      <section>
        <div className="wrap">
          <div className="sec-eyebrow">하고 있는 일</div>
          <h2 className="sec-title">주요 활동</h2>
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
      </section>
    </>
  );
}
