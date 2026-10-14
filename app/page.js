import Link from "next/link";
import MembersCarousel from "./components/MembersCarousel";
import Reveal from "./components/Reveal";
import Hero from "./components/Hero";
import Media from "./components/Media";
import PinExpand from "./components/motion/PinExpand";
import SectionSnap from "./components/motion/SectionSnap";
import PanelAccordion from "./components/motion/PanelAccordion";
import BgTabs from "./components/motion/BgTabs";

export const metadata = {
  title: "팔라티노 멤버스",
};

// sec4 — 멤버스 혜택
const BENEFITS = [
  {
    title: "기업멤버 혜택",
    desc: "브랜드의 지위를, 사업 성과로. 업종 대표 브랜드 심사·선정부터 탑브랜드협회 회원 자격, 클럽 회원 대상 큐레이션 노출까지.",
    href: "/benefit/corporate",
    more: "자세히 보기",
    media: (
      <Media className="bgImg" src="main/05_benefit-corporate" label="기업멤버 혜택 배경" ratio="4:3">
        <span className="veil" />
      </Media>
    ),
  },
  {
    title: "클럽 혜택",
    desc: "검증된 선택, 한 곳에서. 조사 시간과 실패 위험을 줄이는, 검증된 브랜드 큐레이션.",
    href: "/benefit/individual",
    more: "자세히 보기",
    media: (
      <Media className="bgImg" src="main/05_benefit-club" label="클럽 혜택 배경" ratio="4:3">
        <span className="veil" />
      </Media>
    ),
  },
];

// sec5 — 주최·주관 (각 기관 페이지의 요약 문구)
const PARTNERS = [
  {
    title: "한국프리미엄브랜드진흥원",
    desc: "팔라티노 인증의 심사 기준과 절차를 설계하고, 심사 운영·회원 관리·브랜드 콘텐츠를 구체화합니다.",
    href: "/partners/premium-institute",
    more: "자세히 보기",
    media: (
      <Media src="partners/premium-institute/02_about" label="한국프리미엄브랜드진흥원 배경" ratio="16:9">
        <span className="veil" />
      </Media>
    ),
  },
  {
    title: "탑브랜드협회",
    desc: "탑브랜드 기업 대표들의 모임이자 팔라티노 멤버스 프로젝트의 주최 조직입니다.",
    href: "/partners/topbrand",
    more: "자세히 보기",
    media: (
      <Media src="partners/topbrand/02_about" label="탑브랜드협회 배경" ratio="16:9">
        <span className="veil" />
      </Media>
    ),
  },
];

// sec6 — 인증 기준 (인증개요 페이지의 4가지 평가 영역)
const CRITERIA = [
  {
    title: "품질",
    desc: "제품·서비스의 실질적 완성도와 소비자가 납득할 수 있는 수준의 품격을 심사합니다.",
    icon: (
      <>
        <circle cx="18" cy="14" r="9" />
        <path d="M13 22l-3 10 8-4 8 4-3-10" />
        <path d="M14.5 14l2.5 2.5 4.5-5" />
      </>
    ),
  },
  {
    title: "경영 철학",
    desc: "브랜드를 이끄는 경영 이념과 방향성이 일관성 있게 구현되고 있는지 확인합니다.",
    icon: (
      <>
        <rect x="7" y="4" width="22" height="28" rx="2" />
        <path d="M12 12h12M12 18h12M12 24h7" />
      </>
    ),
  },
  {
    title: "시장 신뢰",
    desc: "시장 내 인지도와 소비자·파트너로부터 쌓아온 평판을 종합적으로 평가합니다.",
    icon: <path d="M5 31h26M9 31V19M16 31V12M23 31V16M30 31V7" />,
  },
  {
    title: "지속가능성",
    desc: "안정적인 업력과 경영 이력을 바탕으로 장기적으로 브랜드를 유지할 수 있는지 검토합니다.",
    icon: (
      <>
        <path d="M6 18a12 12 0 0 1 21-8M30 18a12 12 0 0 1-21 8" />
        <path d="M27 4v6h-6M9 32v-6h6" />
      </>
    ),
  },
];

// sec7 — 철학 (팔라티노 소개 페이지의 3원칙)
const PRINCIPLES = [
  { title: "심사를 통과해야만 들어올 수 있습니다", desc: "누구나 가입하는 조직이 아니라, 심사를 통과한 기업만 자리를 얻습니다." },
  { title: "가입이 아니라, 지위를 얻습니다", desc: "선정은 곧 업종을 대표하는 지위이며, 혜택은 그 지위에서 파생됩니다." },
  { title: "인증은 매년 다시 이루어집니다", desc: "매년 자격을 다시 심사하며, 신뢰를 함께 쌓아가는 제도입니다." },
];

export default function HomePage() {
  return (
    <SectionSnap>
      {/* sec1 : 히어로 */}
      <Hero
        media={{ src: "main/01_hero", label: "히어로 메인 비주얼 (영상 가능)", ratio: "16:9", video: true }}
        lines={["품격은 스스로 증명하지 않습니다.", "팔라티노가 증명합니다."]}
        sub="업종당 단 하나, 엄격한 기준을 통과한 기업만이 팔라티노 멤버스가 됩니다."
      >
        <Link className="btn btn-primary" href="/apply">
          기업 심사 요청
        </Link>
        <Link className="btn btn-ghost" href="/benefit/individual">
          클럽 혜택 보기
        </Link>
      </Hero>

      {/* sec2 : 팔라티노 소개 요약 — 이미지 확장 (pin) */}
      <PinExpand
        title="팔라티노 멤버스란?"
        media={<Media src="main/03_brand-band" label="팔라티노 대표 비주얼" ratio="16:9" />}
      >
        <h4>팔라티노 멤버스는 국내 중소·중견기업의 업종별 탑클래스 브랜드를 선정해 하나의 K브랜드로 결집하는 브랜드 멤버십입니다.</h4>
        <p>기업에는 선정 지위와 공동 이미지를, 소비자에게는 좋은 국내 브랜드를 발견할 기준을 제공합니다.</p>
        <Link className="moreBtn" href="/about/intro">
          팔라티노 소개 자세히 보기
          <i className="arr" />
        </Link>
      </PinExpand>

      {/* sec3 : 기업회원 */}
      <section className="sec sec3">
        <div className="innerWrap">
          <Reveal className="titleArea center">
            <h3 className="containerTitle">선정된 팔라티노 기업회원</h3>
            <h4 className="containerSubTitle">업종당 단 하나, 심사를 통과한 기업만 이 자리에 오릅니다.</h4>
          </Reveal>
        </div>
        <Reveal>
          <MembersCarousel
            footerLink={
              <Link className="moreBtn" href="/members/intro">
                기업멤버 전체 보기
                <i className="arr" />
              </Link>
            }
          />
        </Reveal>
      </section>

      {/* sec4 : 멤버스 혜택 — 가로 아코디언 */}
      <section className="sec sec4" id="benefit">
        <div className="innerWrap">
          <Reveal className="titleArea center">
            <h3 className="containerTitle">멤버스 혜택</h3>
            <h4 className="containerSubTitle">기업과 개인,<br />서로 다른 방식으로 같은 가치를 얻습니다.</h4>
          </Reveal>
          <PanelAccordion items={BENEFITS} />
        </div>
      </section>

      {/* sec5 : 주최·주관 — 탭 + 배경 전환 */}
      <BgTabs title="주최·주관" big="Partners" items={PARTNERS} />

      {/* sec6 : 인증 기준 */}
      <section className="sec sec6">
        <div className="innerWrap">
          <Reveal className="titleArea">
            <h3 className="containerTitle">인증 기준</h3>
            <h4 className="containerSubTitle">팔라티노가 보는 4가지 평가 영역</h4>
          </Reveal>
          <div className="rndWrap">
            <Reveal>
              <Media className="thumb" src="certification/overview/03_process-bg" label="인증 기준 이미지" ratio="16:11" />
            </Reveal>
            <Reveal as="ul" className="rndGrid" delay={0.12}>
              {CRITERIA.map((c) => (
                <li key={c.title}>
                  <Link href="/certification/overview">
                    <svg className="ico" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5">
                      {c.icon}
                    </svg>
                    <h5>{c.title}</h5>
                    <p>{c.desc}</p>
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* sec7 : 철학 — 왼쪽 고정 타이틀 + 리스트 */}
      <section className="sec sec7">
        <div className="innerWrap meritWrap">
          <Reveal className="left">
            <h3 className="containerTitle">철학</h3>
            <h4 className="containerSubTitle">팔라티노의 원칙·기준</h4>
          </Reveal>
          <ul className="meritList">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title}>
                <div>
                  <h5>{p.title}</h5>
                  <p>{p.desc}</p>
                </div>
                <p className="word">
                  {String(i + 1).padStart(2, "0")}
                  <small />
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* sec8 : 신청 링크 카드 */}
      <section className="sec sec8">
        <div className="innerWrap linkCards">
          <Reveal>
            <Link href="/apply">
            <Media className="bgImg" src="visuals/apply" label="기업 심사 요청 배경" ratio="16:9">
              <span className="veil" />
            </Media>
            <div className="txt">
              <h4>기업멤버</h4>
              <p>지금 바로 신청하여 팔라티노 기업멤버가 되세요.</p>
            </div>
            <span className="moreBtn">
              기업 심사 요청
              <i className="arr" />
            </span>
          </Link></Reveal>
          <Reveal delay={0.12}>
            <Link href="/apply">
            <Media className="bgImg" src="visuals/benefit-corporate" label="클럽 가입 배경" ratio="16:9">
              <span className="veil" />
            </Media>
            <div className="txt">
              <h4>팔라티노 클럽</h4>
              <p>지금 바로 신청하여 팔라티노 개인멤버가 되세요.</p>
            </div>
            <span className="moreBtn">
              클럽 가입하기
              <i className="arr" />
            </span>
          </Link></Reveal>
        </div>
      </section>
    </SectionSnap>
  );
}
