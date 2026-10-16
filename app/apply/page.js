import SubIntro from "../components/SubIntro";
import ApplyTabs from "../components/ApplyTabs";

export const metadata = { title: "문의하기 | 팔라티노 멤버스" };

export default function ApplyPage() {
  return (
    <>
      <SubIntro
        hideTitle
        label="Apply"
        subtitle="업종당 단 하나, 엄격한 기준을 통과한 기업만이 팔라티노 멤버스가 됩니다."
      />
      <section className="subSec">
        <div className="innerWrap">
          <ApplyTabs />
        </div>
      </section>
    </>
  );
}
