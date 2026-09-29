import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";

export const metadata = { title: "탑브랜드협회 | 팔라티노 멤버스" };

export default function TopbrandPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Partners"
        title="탑브랜드협회"
        subtitle="인증된 기업에게 공식 회원사 자격과 실질적 혜택을 부여하는 협회입니다."
      />
      <section>
        <div className="wrap split">
          <div className="ph">
            <svg viewBox="0 0 24 24" fill="none" stroke="#68635A" strokeWidth="1">
              <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3z" />
            </svg>
          </div>
          <div className="copy">
            <div className="sec-eyebrow">기관 소개</div>
            <h2 className="sec-title">인증된 기업의 공식 자격을 관리합니다</h2>
            <p>
              팔라티노 인증을 통과한 기업에게 정식 회원사 자격을 부여하고, 회원사 네트워크와
              혜택을 운영하는 협회입니다. 인증 이후의 실질적인 활동을 담당합니다.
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
              <div className="feature-img ph"><span>[이미지] 업종 단일 자격 · 4:3</span></div>
              <div className="feature-body">
                <div className="n">01</div>
                <div className="t">업종당 단 하나, 회원사 자격 부여</div>
              </div>
            </div>
            <div className="feature-cell">
              <div className="feature-img ph"><span>[이미지] 비즈니스 네트워크 · 4:3</span></div>
              <div className="feature-body">
                <div className="n">02</div>
                <div className="t">회원사 간 비즈니스 네트워크 운영</div>
              </div>
            </div>
            <div className="feature-cell">
              <div className="feature-img ph"><span>[이미지] 큐레이션 노출 · 4:3</span></div>
              <div className="feature-body">
                <div className="n">03</div>
                <div className="t">개인멤버스 대상 큐레이션 노출 연결</div>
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
              <div className="feature-img ph"><span>[이미지] 자격 발급 · 4:3</span></div>
              <div className="feature-body">
                <div className="n">01</div>
                <div className="t">인증 기업 회원사 자격 발급 및 인증 표식 관리</div>
              </div>
            </div>
            <div className="feature-cell">
              <div className="feature-img ph"><span>[이미지] 커뮤니티 운영 · 4:3</span></div>
              <div className="feature-body">
                <div className="n">02</div>
                <div className="t">회원사 대표자 커뮤니티 운영</div>
              </div>
            </div>
            <div className="feature-cell">
              <div className="feature-img ph"><span>[이미지] 개인멤버스 연결 · 4:3</span></div>
              <div className="feature-body">
                <div className="n">03</div>
                <div className="t">개인멤버스 대상 회원사 노출·연결</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
