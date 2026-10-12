import SubVisual from "../components/SubVisual";
import ApplyTabs from "../components/ApplyTabs";

export const metadata = { title: "문의하기 | 팔라티노 멤버스" };

export default function ApplyPage() {
  return (
    <>
      <SubVisual />
      <section className="subSec">
        <div className="innerWrap">
          <ApplyTabs />
        </div>
      </section>
    </>
  );
}
