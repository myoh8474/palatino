import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import NewsList from "../../components/NewsList";
import { pageMeta } from "../../config/seo";

export const metadata = pageMeta({ title: "팔라티노 멤버스 소식 | 팔라티노 멤버스", description: "팔라티노 멤버스의 새로운 소식을 알려드립니다.", path: "/members/news/" });

export default function MembersNewsPage() {
  return (
    <>
      <SubIntro label="News" title="팔라티노 멤버스의 새로운 소식을 알려드립니다." />
      <SubSec id="news">
        <NewsList />
      </SubSec>
    </>
  );
}
