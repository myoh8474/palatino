import Link from "next/link";
import { notFound } from "next/navigation";
import SubPageHeader from "../../../components/SubPageHeader";
import { NEWS } from "../../../data/news";

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = NEWS.find((n) => n.slug === slug);
  return { title: item ? `${item.title} | 팔라티노 멤버스` : "팔라티노 멤버스" };
}

export default async function NewsDetailPage({ params }) {
  const { slug } = await params;
  const item = NEWS.find((n) => n.slug === slug);
  if (!item) notFound();

  const bodyLines = item.body.split("\n");

  return (
    <>
      <SubPageHeader
        label="News"
        title={item.title}
        hideBanner
      />
      <section className="subSec">
        <div className="innerWrap">
          <div className="news-detail">
            <div className="news-detail-meta">
              <span className="news-date">{item.date}</span>
              <span className="news-category">{item.category}</span>
            </div>
            <div className="news-detail-body">
              {bodyLines.map((line, i) =>
                line === "" ? <br key={i} /> : <p key={i}>{line}</p>
              )}
            </div>
            <div className="news-detail-back">
              <Link href="/members/news" className="news-back-link">← 목록으로</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
