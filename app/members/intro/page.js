import MembersFilter from "../../components/MembersFilter";
import SubIntro from "../../components/SubIntro";
import { pageMeta } from "../../config/seo";

export const metadata = pageMeta({ title: "기업멤버 소개 | 팔라티노 멤버스", description: "국내 브랜드 중 업종별 탑브랜드 단 하나! 팔라티노 멤버스에 선정된 브랜드는 지위와 명예가 함께합니다.", path: "/members/intro/" });

export default function MembersIntroPage() {
  return (
    <>
      <SubIntro
        label="Members"
        title="기업멤버 소개"
        // 2026-10-26 기획 시안 문구
        subtitle={<>국내 브랜드 중 업종별 탑브랜드 단 하나! <br />팔라티노 멤버스에 선정된 브랜드는 지위와 명예가 함께합니다.</>}
      />
      <section>
        <div className="wrap">
          <MembersFilter />
        </div>
      </section>
    </>
  );
}
