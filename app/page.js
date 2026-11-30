import Link from "next/link";
import MembersCarousel from "./components/MembersCarousel";
import Reveal from "./components/Reveal";
import Hero from "./components/Hero";
import Media from "./components/Media";
import EmblemReveal from "./components/motion/EmblemReveal";
import SectionSnap from "./components/motion/SectionSnap";
import SplitShowcase from "./components/motion/SplitShowcase";
import ScrollRevealCopy from "./components/motion/ScrollRevealCopy";
import BgTabs from "./components/motion/BgTabs";
import { CRITERIA } from "./data/criteria";
import { pageMeta } from "./config/seo";
import { PLATFORM_URL } from "./config/links";

export const metadata = pageMeta({ title: "팔라티노 멤버스", path: "/" });

// sec4 — 멤버스 혜택. 멤버스 홈페이지는 기업회원 전용 — 클럽 혜택 카드는 팔라티노 플랫폼 링크로 바꿈 (2026-10-19 피드백)
// lead·desc는 2026-10-26 기획 피드백 문구. desc의 {중괄호}는 강조 글자
const BENEFITS = [
  {
    en: "Corporate",
    title: "기업멤버 혜택",
    lead: "자사 브랜드의 지위와 명성을 새로운 시장 창출로.",
    desc: "선정된 탑브랜드는 업종이 다른 브랜드들로 코마케팅 등 공동 프로모션으로 고객들을 공유하고 새로운 시장을 창출합니다.",
    href: "/benefit/corporate",
    more: "기업멤버 혜택 바로가기", // 2026-10-28 사용자 요청 (라인 박스 버튼)
    media: <Media src="main/05_benefit-corporate" label="기업멤버 혜택 배경" ratio="16:9" />,
  },
  {
    en: "Platform",
    title: "팔라티노 플랫폼",
    lead: "선정 이후, 고객을 만나는 곳.",
    desc: "국내 명품 브랜드를 찾는 고객이라면 {팔라티노} 플랫폼",
    href: PLATFORM_URL, // 2026-11-30 사용자 요청: 팔라티노 플랫폼 사이트로 바로 연결(새 창)
    external: true,
    more: "팔라티노몰 바로가기", // 2026-10-28 라인 박스 버튼, 2026-11-30 문구 변경(사용자 요청)
    media: <Media src="main/05_benefit-club" label="팔라티노 플랫폼 배경" ratio="16:9" />,
  },
];

// sec5 — 주최·주관. 오른쪽 이미지는 각 기관 페이지 상단 사진(마우스를 올린 기관으로 바뀜). 2026-10-26 기획 피드백: 주최 1(대한민국 탑브랜드협회) + 주관 2(한국경제인협회 국제경영원, 한국 프리미엄브랜드 진흥원) 각각 따로
const PARTNERS = [
  {
    role: "주최",
    title: "대한민국 탑브랜드협회",
    desc: "탑브랜드 기업 대표들의 모임이자 팔라티노 멤버스 프로젝트의 주최 조직입니다.",
    href: "/partners/topbrand",
    more: "자세히 보기",
    media: <Media src="visuals/partners-topbrand" label="대한민국 탑브랜드협회 이미지" ratio="16:10" />,
  },
  {
    role: "주관",
    title: "한국경제인협회 국제경영원",
    desc: "한경협 산하 경영·경제교육기관으로 한국 프리미엄브랜드 진흥원과 함께\n선정 기준을 만들고 심사합니다.", // PC 2줄 (2026-10-28 사용자 지정)
    href: "/partners/international-management",
    more: "자세히 보기",
    media: <Media src="visuals/partners-international-management" label="한국경제인협회 국제경영원 이미지" ratio="16:10" />,
  },
  {
    role: "주관",
    title: "한국 프리미엄브랜드 진흥원",
    desc: "팔라티노 멤버스의 선정 기준을 만들고, 그 기준으로 심사하며,\n선정 이후의 활동까지 책임집니다.", // PC 2줄 (2026-10-28 사용자 지정)
    href: "/partners/premium-institute",
    more: "자세히 보기",
    media: <Media src="visuals/partners-premium-institute" label="한국 프리미엄브랜드 진흥원 이미지" ratio="16:10" />,
  },
];

// sec6 — 심사 기준. 인증개요와 같은 데이터 (app/data/criteria.js)

// sec7 — 철학 (팔라티노 소개 페이지의 3원칙). 01 설명 "기업만" → "브랜드만" (2026-10-26 기획 피드백)
const PRINCIPLES = [
  { title: "심사를 통과해야만 들어올 수 있습니다", desc: "누구나 가입하는 조직이 아니라,\n심사를 통과한 브랜드만 자리를 얻습니다." }, // 02·03과 같은 2줄
  { title: "가입이 아니라, 지위를 얻습니다", desc: "선정은 곧 업종을 대표하는 지위이며,\n혜택은 그 지위에서 파생됩니다." }, // 2줄 (2026-10-26 사용자 지정)
  { title: "심사는 매년 다시 이루어집니다", desc: "매년 자격을 다시 심사하며,\n신뢰를 함께 쌓아가는 제도입니다." }, // 2줄 (2026-10-26 사용자 지정)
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
        // 2026-10-26 기획 피드백 문구. {중괄호}는 강조 글자
        // 데스크톱은 앞 두 줄을 한 줄로 이어 2줄, 휴대폰은 3줄 (2026-10-26 사용자 요청) — globals.css .sec1Title
        lines={["업종별 탑 브랜드,", "단 하나의 자리!", "'팔라티노 멤버스'"]}
        sub={"팔라티노 멤버스는 대한민국을 대표하는 \n'{K-브랜드}'를 의미합니다."}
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
        // 2026-10-26 기획 피드백 문구
        lines={["팔라티노 멤버스는 국내 브랜드로서 |중소·중견기업 브랜드 중 엄격한 심사를 통과한\n업종별 단 하나의 탑 브랜드들에게 주어지는 |{명품 K-브랜드}를 의미합니다."]} // 줄바꿈: PC 2줄(2026-10-28), 휴대폰은 "|"까지 4줄(2026-10-26)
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
            {/* 2026-10-26 기획 피드백 문구 */}
            <h4 className="containerSubTitle">업종별 단 하나의 탑 브랜드,<br />엄격한 심사를 통과한 기업만<br /><em className="em">이 자리에</em> 오릅니다.</h4>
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
        {/* 위: 화면 높이의 카피 화면 — 스크롤하면 글자가 한 자씩 나타남.
            2026-10-26 기획 피드백: "기업과 개인…" → 팔라티노 멤버스 탄생 이유 ("멤버스 혜택" 라벨은 배너에 넣었다가 사용자 요청으로 삭제) */}
        <ScrollRevealCopy
          className="is-long"
          label="팔라티노 멤버스 탄생 이유?"
          phases={[["팔라티노 멤버스의 최종 목표는 |'팔라티노 멤버스'라는 ^공동의 K-브랜드로 |한국제품의 우수성을 알리고 ^|{세계시장을 제패}하는 것입니다."]]} // PC 3줄("^", 2026-10-28), 휴대폰 4줄("|", 2026-10-26)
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
                <Media className="thumb" src={`main/07_criteria-${c.img}`} label={`${c.title} 이미지`} ratio="4:3" />
                <div className="criteriaBody">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h5>{c.title}<span className="pts">{c.pts}점</span></h5>
                  <p>{c.desc}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* sec7 : 철학 — 위 제목(작은 두 줄 + 큰 단어) + 원칙 카드 3장을 한 화면에 가로로 (2026-10-26 기획 피드백: 겹쳐 쌓기 → 한 화면 표시) */}
      <section className="sec sec7">
        <div className="innerWrap">
          <Reveal className="principleHead">
            <h3 className="principleLead">
              <span>팔라티노 멤버스의<br />세 가지</span>
              <strong>원칙!</strong>
            </h3>
          </Reveal>
          <Reveal as="ol" stagger className="principleRow">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title}>
                {p.media}
                <div className="principleBody">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h5>{p.title}</h5>
                  <p>
                    {p.desc.split("\n").map((line, j, arr) => (
                      <span key={j}>{line}{j < arr.length - 1 && <br />}</span>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </Reveal>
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
              <p>내 업종의 대표 브랜드, 지금 바로 확인해보세요.</p>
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
              <p>좋은 한국 브랜드를 찾는 고객이라면,<br />팔라티노 플랫폼에서 만나보세요.</p>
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
