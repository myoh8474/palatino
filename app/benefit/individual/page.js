import BenefitPage from "../../components/BenefitPage";
import { PLATFORM_URL } from "../../config/links";
import { pageMeta } from "../../config/seo";

// 메뉴 "클럽 혜택" → "팔라티노 플랫폼" (2026-10-19 피드백). URL은 그대로 둔다.
// 개인회원 가입을 이 사이트에서 받지 않고, 플랫폼으로 가는 길과 기업에게 플랫폼의 가치를 함께 보여 준다.
// 문구는 피드백 예시 그대로. 플랫폼 주소 안내 문구(note)는 2026-10-21 사용자 요청으로 삭제 — 주소가 정해지면 링크로 다시 넣는다.
export const metadata = pageMeta({ title: "팔라티노 플랫폼 | 팔라티노 멤버스", description: "팔라티노 플랫폼은 엄격한 심사를 통과한 업종별 탑브랜드를 클럽회원에게 소개하고, 클럽회원은 나와 가족을 위한 현명한 선택을 발견하는 공간입니다.", path: "/benefit/individual/" });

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
    desc: "나와 가족을 위한 중요한 선택에서 좋은 브랜드를 발견하고, 그 가치를 이해하며,\n엄선된 상품과 서비스를 만나는 개인회원 멤버십입니다.\n\n클럽회원 가입 및 전용 상품 열람은 별도의 팔라티노 플랫폼에서 제공됩니다.",
    cta: { label: "팔라티노 플랫폼 바로가기", href: PLATFORM_URL },
  },
];

export default function BenefitIndividualPage() {
  return (
    <BenefitPage
      cate="Platform"
      heading="팔라티노 플랫폼"
      // 히어로·소개·벤 다이어그램·03 버튼은 2026-10-26 기획 시안 (손가락 아이콘은 쓰지 않음, 띄어쓰기만 다듬음)
      heroSub={"나와 가족을 위한 현명한 선택!\n오늘 하루 35,000번의 선택 중 가장 잘한 현명한 선택!"}
      heroCta={{ label: "팔라티노 플랫폼 바로가기", href: PLATFORM_URL }}
      lead={"대한민국 탑브랜드만 모여 있는 '선택플랫폼'에서\nK-브랜드 명품을 구매하는 라이프 스타일"}
      intro={"팔라티노 플랫폼은 엄격한 심사를 통과한 업종별 탑브랜드를 클럽회원에게 소개하고,\n클럽회원은 나와 가족을 위한 현명한 선택을 발견하는 공간입니다.\n믿을 수 있는 대한민국 명품 브랜드(K-브랜드)를 검색하고 비교하는 시행착오를 줄일 수 있는 \"선택플랫폼\"입니다."}
      venn={{ left: { label: "팔라티노 멤버스", to: 1 }, center: { label: "팔라티노 플랫폼" }, right: { label: "팔라티노 클럽", to: 3 } }}
      benefits={BENEFITS}
      imgBase="benefit/club"
      heroSrc="visuals/benefit-platform"
    />
  );
}
