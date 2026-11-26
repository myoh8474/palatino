import FamilySiteDrop from "./FamilySiteDrop";
import FooterInquiry from "./FooterInquiry";

export default function Footer() {
  return (
    <footer>
      <div className="innerWrap">
        {/* 상단: 간단 상담 폼 / 하단: 회사 정보 */}
        <FooterInquiry />
        <div className="ftTop">
          <div className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand-logo" src="/images/brand/logo-white.png" alt="팔라티노 멤버스" width="1000" height="240" />
          </div>
          <FamilySiteDrop />
        </div>
        <p className="info">
          사업자등록번호 : 401-88-01326&nbsp;&nbsp;|&nbsp;&nbsp;주소 : 서울 강남구 학동로97길 20 4층<br />
          대표전화 : 02-518-5616&nbsp;&nbsp;|&nbsp;&nbsp;FAX : 02-540-3934&nbsp;&nbsp;|&nbsp;&nbsp;어워드 문의 : 02-518-5616&nbsp;&nbsp;|&nbsp;&nbsp;E-mail : es6548@kpbrand.kr
        </p>
        <p className="copy">© 2019 KOREA PREMIUM BRAND ASSOCIATION. ALL RIGHTS RESERVED</p>
      </div>
    </footer>
  );
}
