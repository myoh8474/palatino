import Link from "next/link";
import MembersCarousel from "./components/MembersCarousel";
import Reveal from "./components/Reveal";
import Hero from "./components/Hero";
import Media from "./components/Media";
import EmblemReveal from "./components/motion/EmblemReveal";
import SectionSnap from "./components/motion/SectionSnap";
import SplitShowcase from "./components/motion/SplitShowcase";
import ScrollRevealCopy from "./components/motion/ScrollRevealCopy";
import StackCards from "./components/motion/StackCards";
import BgTabs from "./components/motion/BgTabs";

export const metadata = {
  title: "팔라티노 멤버스",
};

// sec4 — 멤버스 혜택. 멤버스 홈페이지는 기업회원 전용 — 클럽 혜택 카드는 팔라티노 플랫폼 링크로 바꿈 (2026-10-19 피드백)
const BENEFITS = [
  {
    en: "Corporate",
    title: "기업멤버 혜택",
    lead: "브랜드의 지위를, 새로운 고객 접점으로.",
    desc: "업종 대표 브랜드 심사·선정부터 탑브랜드협회 회원 자격, 브랜드 스토리와 코마케팅 제안까지.",
    href: "/benefit/corporate",
    more: "자세히 보기",
    media: <Media src="main/05_benefit-corporate" label="기업멤버 혜택 배경" ratio="16:9" />,
  },
  {
    en: "Platform",
    title: "팔라티노 플랫폼",
    lead: "선정 이후, 고객을 만나는 곳.",
    desc: "좋은 한국 브랜드를 찾는 고객이라면 → 팔라티노 플랫폼",
    href: "/benefit/individual",
    more: "자세히 보기",
    media: <Media src="main/05_benefit-club" label="팔라티노 플랫폼 배경" ratio="16:9" />,
  },
];

// sec5 — 주최·주관 (각 기관 페이지의 요약 문구)
const PARTNERS = [
  {
    title: "한국프리미엄브랜드진흥원",
    desc: "팔라티노 멤버스의 선정 기준을 만들고, 그 기준으로 심사하며, 선정 이후의 활동까지 책임집니다.",
    href: "/partners/premium-institute",
    more: "자세히 보기",
  },
  {
    title: "탑브랜드협회",
    desc: "탑브랜드 기업 대표들의 모임이자 팔라티노 멤버스 프로젝트의 주최 조직입니다.",
    href: "/partners/topbrand",
    more: "자세히 보기",
  },
];

// sec6 — 심사 기준 (인증개요 페이지의 4가지 심사 기준)
const CRITERIA = [
  { title: "품질", desc: "제품·서비스의 실질적 완성도와 소비자가 납득할 수 있는 수준의 품격을 심사합니다." },
  { title: "경영 철학", desc: "브랜드를 이끄는 경영 이념과 방향성이 일관성 있게 구현되고 있는지 확인합니다." },
  { title: "시장 신뢰", desc: "시장 내 인지도와 소비자·파트너로부터 쌓아온 평판을 종합적으로 평가합니다." },
  { title: "지속가능성", desc: "안정적인 업력과 경영 이력을 바탕으로 장기적으로 브랜드를 유지할 수 있는지 검토합니다." },
];

// sec7 — 철학 (팔라티노 소개 페이지의 3원칙)
const PRINCIPLES = [
  { title: "심사를 통과해야만 들어올 수 있습니다", desc: "누구나 가입하는 조직이 아니라, 심사를 통과한 기업만 자리를 얻습니다." },
  { title: "가입이 아니라, 지위를 얻습니다", desc: "선정은 곧 업종을 대표하는 지위이며, 혜택은 그 지위에서 파생됩니다." },
  { title: "심사는 매년 다시 이루어집니다", desc: "매년 자격을 다시 심사하며, 신뢰를 함께 쌓아가는 제도입니다." },
].map((p, i) => ({
  ...p,
  media: <Media src={`main/08_principle-${i + 1}`} label={`원칙 ${i + 1} 이미지`} ratio="5:3" />,
}));

export default function HomePage() {
  return (
    <SectionSnap>
      {/* sec1 : 히어로 */}
      <Hero
        media={{ src: "main/01_hero", label: "히어로 메인 비주얼 (영상 가능)", ratio: "16:9", video: true }}
        // 헤드라인 안A (2026-10-19 피드백·사용자 선택), 서브는 "엄격한" 대신 5년이라는 숫자로
        lines={["업종마다, 단 하나의 자리.", "그 이름, 팔라티노 멤버스."]}
        sub="5년 이상 한 이름으로 한 분야를 지켜온 한국 브랜드 가운데, 심사를 통과한 단 한 곳에게만 주어지는 명품 K브랜드 자격입니다."
      >
        <Link className="btn btn-primary" href="/apply">
          기업 심사 요청
        </Link>
        <Link className="btn btn-ghost" href="/certification/overview#criteria">
          심사 기준 보기
        </Link>
      </Hero>

      {/* sec2 : 팔라티노 소개 요약 — 이미지 확장 (pin) */}
      {/* 팔라티노 멤버스란? — 연한 물결 배경 + 가운데 엠블럼, 아래 문구가 스크롤에 따라 한 자씩 나타남 */}
      <EmblemReveal
        bg={<Media src="main/02_about-bg" label="팔라티노 멤버스란? 배경" ratio="16:9" />}
        emblem={{ src: "/images/brand/emblem.png", width: 600, height: 801, alt: "팔라티노 멤버스 엠블럼" }}
        title="팔라티노 멤버스란?"
        // 2026-10-19 피드백 문구
        lines={["팔라티노 멤버스는 업종별 탑클래스 한국 브랜드가 함께 쓰는 하나의 이름입니다. 각자의 이름은 그대로, 신뢰는 함께."]}
        more={
          <Link className="moreBtn" href="/about/intro">
            팔라티노 소개 자세히 보기
            <i className="arr" />
          </Link>
        }
      />

      {/* sec3 : 기업멤버 — 왼쪽 제목 + 오른쪽 화면 끝까지 흐르는 캐러셀 (비대칭) */}
      <section className="sec sec3">
        <div className="sec3-layout">
          <Reveal className="sec3-head">
            <h3 className="containerTitle">팔라티노 멤버스 선정 브랜드</h3>
            <h4 className="containerSubTitle">업종당 단 하나, 심사를 통과한 기업만 이 자리에 오릅니다.</h4>
            <Link className="moreBtn" href="/members/intro">
              기업멤버 전체 보기
              <i className="arr" />
            </Link>
          </Reveal>
          <Reveal className="sec3-carousel">
            <MembersCarousel />
          </Reveal>
        </div>
      </section>

      {/* sec4 : 멤버스 혜택 — 스크롤 카피 화면 + 좌우 분할 혜택 배너 */}
      <section className="sec sec4" id="benefit">
        {/* 위: 화면 높이의 카피 화면 — 스크롤하면 글자가 한 자씩 나타남 (문구는 기존 그대로 두 단계로 나눔) */}
        <ScrollRevealCopy
          label="멤버스 혜택"
          phases={[["기업과 개인,", "서로 다른 방식으로"], ["같은 가치를 얻습니다."]]}
        />
        {/* 아래: 화면 높이의 좌우 분할 혜택 배너 */}
        <SplitShowcase items={BENEFITS} />
      </section>

      {/* sec5 : 주최·주관 — 블랙 배경, 왼쪽 기관 목록 + 오른쪽 아래 큰 Partners (이미지 없음) */}
      <BgTabs title="주최·주관" big="Partners" items={PARTNERS} />

      {/* sec6 : 심사 기준 — 제목 묶음 + 오른쪽 링크, 아래 가로 4칸(이미지 · 번호 · 영역명 · 설명) */}
      <section className="sec sec6">
        <div className="innerWrap">
          <Reveal className="titleArea criteriaHead">
            <div className="titleStack">
              <h3 className="containerTitle">심사 기준</h3>
              <h4 className="containerSubTitle">쉽게 얻을 수 있다면, 권위가 아닙니다.<br />팔라티노 멤버스의 4가지 심사 기준</h4>
            </div>
            <Link className="moreBtn" href="/certification/overview#criteria">
              심사 기준 자세히 보기
              <i className="arr" />
            </Link>
          </Reveal>
          <Reveal as="ol" stagger className="criteriaRow">
            {CRITERIA.map((c, i) => (
              <li key={c.title}>
                <Media className="thumb" src={`main/07_criteria-${i + 1}`} label={`${c.title} 이미지`} ratio="4:3" />
                <div className="criteriaBody">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h5>{c.title}</h5>
                  <p>{c.desc}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* sec7 : 철학 — 왼쪽 고정 제목(작은 두 줄 + 큰 단어) + 오른쪽 겹쳐 쌓이는 원칙 카드 3장 (연회색) */}
      <section className="sec sec7">
        <div className="innerWrap">
          <StackCards lead={["팔라티노 멤버스의", "세 가지"]} word="원칙." items={PRINCIPLES} />
        </div>
      </section>

      {/* sec8 : 신청 링크 카드 */}
      <section className="sec sec8">
        <div className="innerWrap linkCards">
          <Reveal>
            <Link href="/apply">
            <Media className="bgImg" src="main/09_cta-corporate" label="기업 심사 요청 배경" ratio="16:9">
              <span className="veil" />
            </Media>
            <div className="txt">
              <h4>기업멤버</h4>
              <p>내 업종의 대표 이름, 지금 바로 확인해보세요.</p>
            </div>
            <span className="moreBtn">
              기업 심사 요청
              <i className="arr" />
            </span>
          </Link></Reveal>
          {/* 개인회원은 이 사이트에서 가입받지 않고 팔라티노 플랫폼 안내로 보냄 (2026-10-19 피드백) */}
          <Reveal delay={0.12}>
            <Link href="/benefit/individual">
            <Media className="bgImg" src="main/09_cta-club" label="팔라티노 플랫폼 배경" ratio="16:9">
              <span className="veil" />
            </Media>
            <div className="txt">
              <h4>팔라티노 플랫폼</h4>
              <p>좋은 한국 브랜드를 찾는 고객이라면, 팔라티노 플랫폼에서 만나보세요.</p>
            </div>
            <span className="moreBtn">
              팔라티노 플랫폼 보기
              <i className="arr" />
            </span>
          </Link></Reveal>
        </div>
      </section>
    </SectionSnap>
  );
}
