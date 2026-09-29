import FamilySiteDrop from "./FamilySiteDrop";

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <div className="footer-info">
          <div className="footer-brand">팔라티노 멤버스</div>
          <p>
            사업자등록번호 : 401-88-01326&nbsp;&nbsp;|&nbsp;&nbsp;주소 : 서울 강남구 학동로97길 20 4층<br />
            대표전화 : 02-518-5616&nbsp;&nbsp;|&nbsp;&nbsp;FAX : 02-540-3934&nbsp;&nbsp;|&nbsp;&nbsp;어워드 문의 : 02-518-5616&nbsp;&nbsp;|&nbsp;&nbsp;E-mail : es6548@kpbrand.kr
          </p>
          <span className="footer-copy">© 2019 KOREA PREMIUM BRAND ASSOCIATION. ALL RIGHTS RESERVED</span>
        </div>
        <FamilySiteDrop />
      </div>
    </footer>
  );
}
