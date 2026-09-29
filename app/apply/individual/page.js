import IndividualJoinForm from "../../components/IndividualJoinForm";
import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";

export const metadata = { title: "개인회원 신청 | 팔라티노 멤버스" };

export default function ApplyIndividualPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Apply"
        title="개인회원"
        subtitle="수많은 광고 대신, 검증된 하나를 만나세요."
      />
      <section>
        <div className="wrap split">
          <div className="price-card">
            <div className="amount">
              연 100,000<small>원</small>
            </div>
            <ul>
              <li>업종별 검증 브랜드 큐레이션</li>
              <li>회원 전용 혜택 및 초청 행사</li>
              <li>신제품 프라이빗 프리뷰</li>
            </ul>
          </div>
          <IndividualJoinForm />
        </div>
      </section>
    </>
  );
}
