import MembersFilter from "../../components/MembersFilter";
import SubIntro from "../../components/SubIntro";

export const metadata = { title: "기업멤버 소개 | 팔라티노 멤버스" };

export default function MembersIntroPage() {
  return (
    <>
      <SubIntro
        hideTitle
        label="Members"
        title="기업멤버 소개"
        subtitle="업종별, 연도별로 활동해 온 팔라티노 멤버스입니다."
      />
      <section>
        <div className="wrap">
          <MembersFilter />
        </div>
      </section>
    </>
  );
}
