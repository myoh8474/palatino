import MembersFilter from "../../components/MembersFilter";
import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";

export const metadata = { title: "기업멤버 소개 | 팔라티노 멤버스" };

export default function MembersIntroPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Members"
        title="기업멤버 소개"
        subtitle="업종별, 연도별로 활동해 온 팔라티노 멤버스입니다."
        hideBanner
      />
      <section style={{ paddingTop:"10px" }}>
        <div className="wrap">
          <MembersFilter />
        </div>
      </section>
    </>
  );
}
