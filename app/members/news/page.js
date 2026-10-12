import SubVisual from "../../components/SubVisual";
import SubSec from "../../components/SubSec";
import NewsList from "../../components/NewsList";

export const metadata = { title: "팔라티노 멤버스 소식 | 팔라티노 멤버스" };

export default function MembersNewsPage() {
  return (
    <>
      <SubVisual />
      <SubSec id="news" label="News" title={<>팔라티노 멤버스의<br />새로운 소식을 알려드립니다.</>}>
        <NewsList />
      </SubSec>
    </>
  );
}
