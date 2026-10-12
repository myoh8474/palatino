import Link from "next/link";
import MembersCarousel from "./components/MembersCarousel";
import CtaBand from "./components/CtaBand";
import Reveal from "./components/Reveal";
import ScrollZoom from "./components/ScrollZoom";
import Hero from "./components/Hero";
import Media from "./components/Media";

export const metadata = {
  title: "팔라티노 멤버스",
};

export default function HomePage() {
  return (
    <>
      <Hero
        media={{ src: "main/01_hero", label: "히어로 메인 비주얼 (영상 가능)", ratio: "16:9", video: true }}
        eyebrow="팔라티노 멤버스"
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

      <section>
        <Reveal>
          <div className="wrap intro-copy">
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--t-h2)", fontWeight: 800, lineHeight: 1.2, marginBottom: "24px" }}>
              팔라티노 멤버스란?
            </div>
            <p>팔라티노 멤버스는 국내 중소·중견기업의 업종별 탑클래스 브랜드를 선정해 하나의 K브랜드로 결집하는 브랜드 멤버십입니다.</p>
            <p>기업에는 선정 지위와 공동 이미지를, 소비자에게는 좋은 국내 브랜드를 발견할 기준을 제공합니다.</p>
            <Link className="sec-link" href="/about/intro">
              팔라티노 소개 자세히 보기
            </Link>
          </div>
        </Reveal>
      </section>

      <ScrollZoom className="wide-img-band">
        <Media className="wide-img-ph" src="main/03_brand-band" label="팔라티노 대표 비주얼" ratio="16:4" />
      </ScrollZoom>

      <section className="full-sec">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div className="sec-title">선정된 팔라티노 기업회원</div>
              <p className="sec-lead">업종당 단 하나, 심사를 통과한 기업만 이 자리에 오릅니다.</p>
            </div>
            <MembersCarousel footerLink={<Link className="sec-link" href="/members/intro">기업멤버 전체 보기</Link>} />
          </Reveal>
        </div>
      </section>

      <section id="benefit" className="benefit-sec">
        <div className="wrap">
          <Reveal>
            <div className="sec-head">
              <div className="sec-title">멤버스 혜택</div>
              <p className="sec-lead">기업과 개인, 서로 다른 방식으로 같은 가치를 얻습니다.</p>
            </div>
          </Reveal>
          <Reveal>
          <div className="lifestyle-split">
            <div className="lifestyle-card">
              <Media className="lifestyle-bg" src="main/05_benefit-corporate" label="기업멤버 혜택 배경" ratio="4:3" />
              <div className="lifestyle-veil" />
              <div className="lifestyle-mark center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <circle cx="8.5" cy="10.5" r="1.5" />
                  <path d="M21 15l-5-4-4 3-3-2-6 5" />
                </svg>
                <div>기업멤버 혜택</div>
              </div>
              <div className="lifestyle-inner">
                <div className="lifestyle-mark corner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="5" width="18" height="14" rx="1" />
                    <circle cx="8.5" cy="10.5" r="1.5" />
                    <path d="M21 15l-5-4-4 3-3-2-6 5" />
                  </svg>
                  <div>기업멤버 혜택</div>
                </div>
                <div className="lifestyle-more">
                  <p>
                    브랜드의 지위를, 사업 성과로. 업종 대표 브랜드 심사·선정부터 탑브랜드협회
                    회원 자격, 클럽 회원 대상 큐레이션 노출까지.
                  </p>
                  <Link className="lifestyle-btn" href="/benefit/corporate">
                    자세히 보기
                  </Link>
                </div>
              </div>
            </div>
            <div className="lifestyle-card">
              <Media className="lifestyle-bg" src="main/05_benefit-club" label="클럽 혜택 배경" ratio="4:3" />
              <div className="lifestyle-veil" />
              <div className="lifestyle-mark center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                  <path d="M16 14c2.8 0 5 2.2 5 5" />
                </svg>
                <div>클럽 혜택</div>
              </div>
              <div className="lifestyle-inner">
                <div className="lifestyle-mark corner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                    <path d="M16 14c2.8 0 5 2.2 5 5" />
                  </svg>
                  <div>클럽 혜택</div>
                </div>
                <div className="lifestyle-more">
                  <p>검증된 선택, 한 곳에서. 조사 시간과 실패 위험을 줄이는, 검증된 브랜드 큐레이션.</p>
                  <Link className="lifestyle-btn" href="/benefit/individual">
                    자세히 보기
                  </Link>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
