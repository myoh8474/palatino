import InquiryForm from "./InquiryForm";

export default function CtaBand() {
  return (
    <section className="cta-band" id="apply">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-title">기업멤버스 신청문의</div>
          <p className="sec-lead">신청 자격과 절차를 확인하고, 지금 문의하세요.</p>
        </div>
        <InquiryForm />
      </div>
    </section>
  );
}
