import SubIntro from "../components/SubIntro";
import ApplyTabs from "../components/ApplyTabs";
import { pageMeta } from "../config/seo";

export const metadata = pageMeta({ title: "기업 심사 요청 | 팔라티노 멤버스", description: "5년 이상 한 이름으로 한 분야를 지켜온 한국 브랜드 가운데, 심사를 통과한 단 한 곳에게만 주어지는 명품 K-브랜드 자격입니다. 팔라티노 멤버스 기업 심사를 요청하세요.", path: "/apply/" });

export default function ApplyPage() {
  return (
    <>
      <SubIntro
        label="Apply"
        subtitle="5년 이상 한 이름으로 한 분야를 지켜온 한국 브랜드 가운데, 심사를 통과한 단 한 곳에게만 주어지는 명품 K-브랜드 자격입니다."
      />
      <section className="subSec">
        <div className="innerWrap">
          <ApplyTabs />
        </div>
      </section>
    </>
  );
}
