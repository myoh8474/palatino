import Link from "next/link";
import SubPageHeader from "../../components/SubPageHeader";
import { BRANDS, getBrandSlug } from "../../data/brands";
import Media from "../../components/Media";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";

const BRAND_DB = {
  claire: {
    supertitle: "클레어 스킨",
    title: "피부의 언어를 먼저 듣습니다",
    subtitle: "스킨케어 · 2027 선정",
    productsHeading: "클레어 스킨의 대표 제품",
    intro: {
      eyebrow: "브랜드 소개",
      heading: "자극 없이, 그러나 확실하게",
      body: `클레어 스킨은 민감성 피부를 가진 소비자들이 선택지가 너무 없다는 문제 의식에서 출발했습니다. 자극 없이도 효과가 있어야 한다는 원칙 아래, 모든 성분과 배합을 피부과 전문의와 함께 설계합니다.\n\n출시 전 임상 테스트를 자체 기준보다 30% 더 강화된 조건으로 진행합니다. 그 결과가 제품에 담깁니다.`,
    },
    stats: [
      { n: "2027", label: "선정 연도" },
      { n: "1년", label: "자격 유효기간" },
      { n: "스킨케어", label: "선정 업종" },
    ],
    products: [
      { img: "세럼 제품 이미지 · 4:3", t: "리페어 세럼 앰플", d: "손상된 피부 장벽을 집중 회복하는 고농축 세럼입니다. 4주 사용 후 피부 수분도 38% 개선." },
      { img: "크림 제품 이미지 · 4:3", t: "배리어 크림", d: "외부 자극으로부터 피부를 보호하는 장벽 강화 크림으로, 민감성 피부에 최적화되어 있습니다." },
      { img: "토너 제품 이미지 · 4:3", t: "젠틀 토너 패드", d: "순한 성분으로 각질을 정리하고 다음 스텝 흡수를 돕는 데일리 토너 패드입니다." },
    ],
  },
  sereno: {
    supertitle: "세레노 슬립",
    title: "잘 자는 것이 가장 품격 있는 회복입니다",
    subtitle: "침구 · 2027 선정",
    productsHeading: "세레노 슬립의 주요 제품",
    intro: {
      eyebrow: "브랜드 소개",
      heading: "수면을 설계하는 매트리스 브랜드",
      body: `세레노 슬립은 수면 연구소와 협력해 체압 분산, 온도 조절, 소재 내구성 세 가지를 동시에 잡는 매트리스를 개발합니다. 국내 생산 라텍스와 포켓스프링을 직접 조합해, 각 제품군의 지지력과 탄성을 독립적으로 설계합니다.\n\n단순히 편안한 매트리스가 아니라, 수면의 질을 수치로 입증할 수 있는 제품을 만드는 것이 세레노의 기준입니다. 출시 전 수면 임상 데이터를 확보하는 과정을 10년째 유지하고 있습니다.`,
    },
    stats: [
      { n: "2027", label: "선정 연도" },
      { n: "1년", label: "자격 유효기간" },
      { n: "침구", label: "선정 업종" },
    ],
    products: [
      { img: "시그니처 매트리스 이미지 · 4:3", t: "세레노 시그니처 매트리스", d: "라텍스와 포켓스프링 이중 구조로 체압을 균등하게 분산합니다. 7존 지지 설계 적용." },
      { img: "필로우 이미지 · 4:3", t: "에르고 필로우", d: "경추 곡선에 맞춘 인체공학 베개로, 높이 조절 레이어를 개인 수면 습관에 맞게 구성할 수 있습니다." },
      { img: "토퍼 이미지 · 4:3", t: "슬림 라텍스 토퍼", d: "기존 매트리스 위에 더하는 천연 라텍스 토퍼로, 수면 감도를 즉시 개선하는 가장 간단한 방법입니다." },
    ],
  },
};

const FALLBACK = {
  supertitle: "브랜드명",
  title: "브랜드 슬로건",
  subtitle: "업종 · 선정 연도",
  productsHeading: "주요 제품·서비스",
  intro: {
    eyebrow: "브랜드 소개",
    heading: "브랜드 소개 제목",
    body: "브랜드 설립 배경과 철학을 소개합니다.\n\n두 번째 문단이 들어갑니다.",
  },
  stats: [
    { n: "—", label: "선정 연도" },
    { n: "1년", label: "자격 유효기간" },
    { n: "—", label: "선정 업종" },
  ],
  products: [
    { img: "제품 이미지 1 · 4:3", t: "제품명 1", d: "제품 설명이 들어갑니다." },
    { img: "제품 이미지 2 · 4:3", t: "제품명 2", d: "제품 설명이 들어갑니다." },
    { img: "제품 이미지 3 · 4:3", t: "제품명 3", d: "제품 설명이 들어갑니다." },
  ],
};

// 선정 브랜드 상세 페이지를 빌드할 때 모두 미리 만든다 (HTML 내보내기 필수). 목록에 없는 주소는 404
export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: getBrandSlug(b) }));
}
export const dynamicParams = false;

// 지금 상세 페이지는 예시 브랜드라 검색엔진에 노출하지 않는다(noindex, 사이트 지도에도 없음).
// 실제 선정 결과로 바꾸면 robots 줄을 지우고 app/config/seo.js 의 SITEMAP_PAGES 에 주소를 추가한다.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const name = BRANDS.find((b) => getBrandSlug(b) === slug)?.name ?? "기업멤버";
  return { title: `${name} | 팔라티노 멤버스`, robots: { index: false, follow: true } };
}

export default async function BrandDetailPage({ params }) {
  const { slug } = await params;
  const brand = BRAND_DB[slug] ?? FALLBACK;

  const idx = BRANDS.findIndex((b) => getBrandSlug(b) === slug);
  const prev = idx > 0 ? BRANDS[idx - 1] : null;
  const next = idx < BRANDS.length - 1 ? BRANDS[idx + 1] : null;

  return (
    <>
      <SubPageHeader
        label={
          <span className="label-breadcrumb">
            <Link href="/members/intro">기업멤버 소개</Link>
            <span className="label-sep">›</span>
            {brand.supertitle}
          </span>
        }
        supertitle={brand.supertitle}
        title={brand.title}
        subtitle={brand.subtitle}
        hideBanner
      />

      {/* ② 대표 비주얼 */}
      <section className="subSec gray">
        <div className="innerWrap">
          <Reveal>
            <Media className="wideThumb" src={`members/${slug}/hero`} label="브랜드 대표 비주얼" ratio="21:9" />
          </Reveal>
        </div>
      </section>

      {/* ③ 브랜드 소개 */}
      <SubSec
        id="intro"
        label={brand.intro.eyebrow}
        title={brand.intro.heading}
        lead={brand.intro.body.split("\n\n").map((para, i) => (
          <span key={i} style={{ display: "block", marginTop: i ? "16px" : 0 }}>{para}</span>
        ))}
      >
        <Reveal>
          <Media className="wideThumb" src={`members/${slug}/intro`} label="브랜드 소개 이미지" ratio="21:9" />
        </Reveal>
      </SubSec>

      {/* ④ 선정 정보 — 첫 선정이 2027년이라 "N년 연속"은 쓰지 않음 (2026-10-19 피드백) */}
      <SubSec id="cert" gray>
        <div className="certRow">
        <Reveal className="certEmblem">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/emblem.png" alt="팔라티노 멤버스 엠블럼" width="600" height="801" />
        </Reveal>
        <Reveal as="ul" className="statGrid col3">
          {brand.stats.map((s) => (
            <li key={s.label}>
              <strong>{s.n}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </Reveal>
        </div>
      </SubSec>

      {/* ⑤ 주요 제품·서비스 */}
      <SubSec id="products" label="주요 제품·서비스" title={brand.productsHeading}>
        <Reveal stagger className="cardGrid">
          {brand.products.map((p, i) => (
            <div className="card" key={i}>
              <Media className="thumb" src={`members/${slug}/product-${i + 1}`} label={p.img.replace(" · 4:3", "")} ratio="4:3" />
              <h4>{p.t}</h4>
              <p>{p.d}</p>
            </div>
          ))}
        </Reveal>
      </SubSec>

      {/* 이전/다음 */}
      <nav className="brand-pager">
        {prev
          ? <Link href={`/members/${getBrandSlug(prev)}`} className="brand-pager-btn">← 이전</Link>
          : <span className="brand-pager-btn disabled">← 이전</span>
        }
        <Link href="/members/intro" className="brand-pager-btn">목록</Link>
        {next
          ? <Link href={`/members/${getBrandSlug(next)}`} className="brand-pager-btn">다음 →</Link>
          : <span className="brand-pager-btn disabled">다음 →</span>
        }
      </nav>
    </>
  );
}
