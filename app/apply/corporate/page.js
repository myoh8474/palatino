import CorporateApplyForm from "../../components/CorporateApplyForm";
import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";

export const metadata = { title: "기업회원 신청 | 팔라티노 멤버스" };

export default function ApplyCorporatePage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Apply"
        title="기업회원"
        subtitle="우리 업종의 자리는, 아직 인증 대상입니다."
      />
      <section>
        <div className="wrap">
          <div className="sec-eyebrow">신청 자격 요건</div>
          <h2 className="sec-title">신청 전 확인 사항</h2>
          <div className="req-list">
            <div className="req-item">
              <div className="k">기업 규모</div>
              <div className="v">대기업 제외, 국내 중소·중견기업 기준 — 세부 요건 확정 예정</div>
            </div>
            <div className="req-item">
              <div className="k">브랜드 요건</div>
              <div className="v">자체 브랜드 보유, 최소 업력 기준 등 — 확정 예정</div>
            </div>
            <div className="req-item">
              <div className="k">업종 해당 여부</div>
              <div className="v">업종분류표상 14개 대분류 중 하나에 해당해야 합니다</div>
            </div>
            <div className="req-item">
              <div className="k">제출 서류</div>
              <div className="v">사업자등록증, 재무자료, 브랜드 소개 자료 등 — 목록 확정 예정</div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="callout">
            신청 및 비용 납부가 인증을 자동으로 보장하지 않으며, 기준을 충족해야 최종
            인증됩니다.
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-eyebrow">신청서</div>
          <h2 className="sec-title">기업회원 인증 신청</h2>
          <CorporateApplyForm />
        </div>
      </section>
    </>
  );
}
