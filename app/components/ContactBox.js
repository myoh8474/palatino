export default function ContactBox({
  title = "문의 안내",
  desc = "인증 절차와 관련해 궁금한 점은 사무국으로 문의해 주세요.",
  phone = "02-0000-0000",
  email = "certification@palatino.co.kr",
}) {
  return (
    <div className="contact-box">
      <div className="contact-box-text">
        <div className="t">{title}</div>
        <p className="d">{desc}</p>
      </div>
      <div className="contact-box-info">
        <div className="row">
          <span className="k">TEL</span>
          <span className="v">{phone}</span>
        </div>
        <div className="row">
          <span className="k">EMAIL</span>
          <span className="v">{email}</span>
        </div>
      </div>
    </div>
  );
}
