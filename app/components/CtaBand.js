import InquiryForm from "./InquiryForm";
import SubSec from "./SubSec";

export default function CtaBand() {
  return (
    <SubSec id="apply" gray className="cta-band" label="기업 심사 문의" title="신청 자격과 절차를 확인하고, 지금 문의하세요.">
      <InquiryForm />
    </SubSec>
  );
}
