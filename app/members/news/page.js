import SubVisual from "../../components/SubVisual";
import NewsList from "../../components/NewsList";

export const metadata = { title: "팔라티노 멤버스 소식 | 팔라티노 멤버스" };

export default function MembersNewsPage() {
  return (
    <>
      <SubVisual />
      <section className="news-page-section">
        <div className="wrap">
          <div className="news-page-header">
            <div className="news-page-eyebrow">News</div>
            <h1 className="news-page-title">
              팔라티노 멤버스의<br />새로운 소식을 알려드립니다.
            </h1>
          </div>
          <NewsList />
        </div>
      </section>
    </>
  );
}
