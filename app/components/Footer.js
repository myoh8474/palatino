import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">팔라티노 멤버스</div>
            <p style={{ fontSize: "12.5px", lineHeight: 1.8, maxWidth: "260px" }}>
              엄격한 기준으로 선별된 기업만 모이는 인증제도
            </p>
          </div>
          <div className="footer-col">
            <h4>팔라티노 소개</h4>
            <Link href="/about/intro">팔라티노 소개</Link>
          </div>
          <div className="footer-col">
            <h4>협력사</h4>
            <Link href="/partners/premium-institute">한국프리미엄브랜드진흥원</Link>
            <Link href="/partners/topbrand">탑브랜드협회</Link>
            <Link href="/partners/sponsors">후원사</Link>
          </div>
          <div className="footer-col">
            <h4>멤버스혜택</h4>
            <Link href="/benefit/corporate">기업멤버혜택</Link>
            <Link href="/benefit/individual">개인멤버혜택</Link>
          </div>
          <div className="footer-col">
            <h4>멤버스 신청</h4>
            <Link href="/apply/corporate">기업회원</Link>
            <Link href="/apply/individual">개인회원</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2027 Palatino Members. All rights reserved.</span>
          <span>상호 · 사업자등록번호 · 주소 등 법정 표기 예정</span>
        </div>
      </div>
    </footer>
  );
}
