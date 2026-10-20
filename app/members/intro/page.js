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
        subtitle="업종마다 단 하나. 그 자리에 선정된 브랜드들입니다."
      />
      <section>
        <div className="wrap">
          <MembersFilter />
        </div>
      </section>
    </>
  );
}
