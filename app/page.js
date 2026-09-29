import Link from "next/link";
import InquiryForm from "./components/InquiryForm";

export const metadata = {
  title: "팔라티노 멤버스",
};

export default function HomePage() {
  return (
    <>
      <header className="hero">
        <div className="hero-frame" />
        <div className="wrap hero-inner">
          <div className="hero-eyebrow">팔라티노 멤버스</div>
          <h1>
            품격은 스스로 증명하지 않습니다.
            <br />
            팔라티노가 증명합니다.
          </h1>
          <p className="sub">
            업종당 단 하나, 엄격한 기준을 통과한 기업만이 팔라티노 멤버스가 됩니다.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-primary" href="/apply/corporate">
              기업멤버스 신청
            </Link>
            <Link className="btn btn-ghost" href="/benefit/individual">
              개인멤버혜택 보기
            </Link>
          </div>
        </div>
      </header>

      <section>
        <div className="wrap intro-copy">
          <div style={{ color: "var(--brass)", fontSize: "13px", marginBottom: "18px" }}>
            팔라티노란
          </div>
          <p>
            팔라티노는 국내 중소·중견기업 브랜드를 대상으로
            <br />
            품격과 경영 철학을 심사하는 인증제도이며,
            <br />
            이 심사를 통과해 업종별 단 하나로 인증된 기업을
            <br />
            팔라티노 멤버스라 부릅니다.
          </p>
          <Link className="sec-link" href="/about/intro">
            팔라티노 소개 자세히 보기
          </Link>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-title">인증된 팔라티노 멤버스</div>
            <p className="sec-lead">업종당 단 하나, 심사를 통과한 기업만 이 자리에 오릅니다.</p>
          </div>
          <div className="logo-strip" style={{ justifyContent: "center" }}>
            {["뷰티·코스메틱", "F&B·외식", "웨딩·이벤트", "주얼리·시계", "리빙·홈퍼니싱"].map(
              (cap) => (
                <div className="logo-card" key={cap}>
                  <div className="ph">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#8B8579" strokeWidth="1">
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  </div>
                  <div className="cap">{cap}</div>
                </div>
              )
            )}
          </div>
          <div style={{ textAlign: "center" }}>
            <Link className="sec-link" href="/members/intro">
              기업멤버 전체 보기
            </Link>
          </div>
        </div>
      </section>

      <section id="benefit">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-title">멤버스혜택</div>
            <p className="sec-lead">기업과 개인, 서로 다른 방식으로 같은 가치를 얻습니다.</p>
          </div>
          <div className="lifestyle-split">
            <div className="lifestyle-card">
              <div className="lifestyle-bg ph">
                <svg viewBox="0 0 24 24" fill="none" stroke="#8B8579" strokeWidth="1">
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <circle cx="8.5" cy="10.5" r="1.5" />
                  <path d="M21 15l-5-4-4 3-3-2-6 5" />
                </svg>
              </div>
              <div className="lifestyle-veil" />
              <div className="lifestyle-mark center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <circle cx="8.5" cy="10.5" r="1.5" />
                  <path d="M21 15l-5-4-4 3-3-2-6 5" />
                </svg>
                <div>기업멤버혜택</div>
              </div>
              <div className="lifestyle-inner">
                <div className="lifestyle-mark corner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <rect x="3" y="5" width="18" height="14" rx="1" />
                    <circle cx="8.5" cy="10.5" r="1.5" />
                    <path d="M21 15l-5-4-4 3-3-2-6 5" />
                  </svg>
                  <div>기업멤버혜택</div>
                </div>
                <div className="lifestyle-more">
                  <p>
                    브랜드의 지위를, 사업 성과로. 업종 대표 브랜드 심사·선정부터 탑브랜드협회
                    회원 자격, 개인멤버 대상 큐레이션 노출까지.
                  </p>
                  <Link className="lifestyle-btn" href="/benefit/corporate">
                    자세히 보기
                  </Link>
                </div>
              </div>
            </div>
            <div className="lifestyle-card">
              <div className="lifestyle-bg ph">
                <svg viewBox="0 0 24 24" fill="none" stroke="#8B8579" strokeWidth="1">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                  <path d="M16 14c2.8 0 5 2.2 5 5" />
                </svg>
              </div>
              <div className="lifestyle-veil" />
              <div className="lifestyle-mark center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="9" cy="8" r="3" />
                  <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                  <path d="M16 14c2.8 0 5 2.2 5 5" />
                </svg>
                <div>개인멤버혜택</div>
              </div>
              <div className="lifestyle-inner">
                <div className="lifestyle-mark corner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                    <path d="M16 14c2.8 0 5 2.2 5 5" />
                  </svg>
                  <div>개인멤버혜택</div>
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
        </div>
      </section>

      <section className="cta-band" id="apply">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-title">
              우리 업종의 자리는,
              <br />
              아직 인증 대상입니다
            </div>
            <p className="sec-lead">신청 자격과 절차를 확인하고, 지금 문의하세요.</p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
