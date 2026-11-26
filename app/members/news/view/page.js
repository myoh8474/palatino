import { Suspense } from "react";
import NewsDetail from "../../../components/NewsDetail";
import { pageMeta } from "../../../config/seo";

// 멤버스 소식 상세 — /members/news/view/?id=글번호. 글 내용은 브라우저에서 회사 서버(/api/news.php)로 불러온다(NewsDetail).
// 주소 뒤 ?id= 로 글이 바뀌므로 대표 주소(canonical)는 넣지 않는다. 글 제목은 불러온 뒤 브라우저 탭 제목으로 바뀐다.
export const metadata = pageMeta({ title: "팔라티노 멤버스 소식 | 팔라티노 멤버스", description: "팔라티노 멤버스의 새로운 소식을 알려드립니다." });

export default function NewsViewPage() {
  return (
    <Suspense fallback={null}>
      <NewsDetail />
    </Suspense>
  );
}
