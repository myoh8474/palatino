import BenefitPage from "../../components/BenefitPage";

// 메뉴 "클럽 혜택" → "팔라티노 플랫폼" (2026-10-19 피드백). URL은 그대로 둔다.
// 개인회원 가입을 이 사이트에서 받지 않고, 플랫폼으로 가는 길과 기업에게 플랫폼의 가치를 함께 보여 준다.
// 문구는 피드백 예시 그대로. 플랫폼 주소는 확정 전이라 링크 없이 [확정 필요]로 둔다.
export const metadata = { title: "팔라티노 플랫폼 | 팔라티노 멤버스" };

const BENEFITS = [
  {
    num: "01",
    title: "기업멤버",
    desc: "브랜드의 철학과 제품력을 소비자에게 소개합니다.",
  },
  {
    num: "02",
    title: "클럽회원",
    desc: "좋은 브랜드를 발견하고, 회원만을 위한 구매 경험을 누립니다.",
  },
  {
    num: "03",
    title: "팔라티노 클럽이란?",
    desc: "나와 가족을 위한 중요한 선택에서 좋은 브랜드를 발견하고, 그 가치를 이해하며, 엄선된 상품과 서비스를 만나는 개인회원 멤버십입니다. 클럽회원 가입 및 전용 상품 열람은 별도의 팔라티노 플랫폼에서 제공됩니다.",
  },
];

export default function BenefitIndividualPage() {
  return (
    <BenefitPage
      cate="Platform"
      heading="팔라티노 플랫폼"
      lead={<>선정된 브랜드가, 그 가치를<br />알아보는 사람들과 만나는 곳.</>}
      intro="팔라티노 플랫폼은 선정된 기업멤버의 브랜드를 클럽회원에게 소개하고, 클럽회원이 자신과 가족을 위한 좋은 선택을 발견하는 공간입니다."
      note="좋은 한국 브랜드를 찾는 고객이라면 → 팔라티노 플랫폼 [확정 필요: 팔라티노 플랫폼 주소]"
      benefits={BENEFITS}
      imgBase="benefit/club"
      heroSrc="visuals/benefit-corporate"
    />
  );
}
