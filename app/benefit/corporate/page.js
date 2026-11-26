import BenefitPage from "../../components/BenefitPage";
import { pageMeta } from "../../config/seo";

export const metadata = pageMeta({ title: "기업멤버 혜택 | 팔라티노 멤버스", description: "선정은 끝이 아니라, 증명의 시작입니다. 선정서와 상패, 합동 선정식과 보도자료, 대한민국 탑브랜드협회 회원사 자격, 팔라티노 멤버스 인증마크 사용 등 기업멤버 혜택을 소개합니다.", path: "/benefit/corporate/" });

// 본문 desc는 2026-10-26 기획 시안 문구(\n은 줄바꿈). 약속 범위는 사업개념 v2 기본 혜택과 같음
const BENEFITS = [
  {
    num: "01",
    title: "선정 및 지위 부여",
    desc: "선정서와 상패, 합동 선정식과 보도자료.\n업종별 단 한 곳이라는 사실을 고객 앞에 보여줄 수 있습니다.",
  },
  {
    num: "02",
    title: "협회 회원 자격",
    desc: "선정과 함께 대한민국 탑브랜드협회 회원사가 됩니다.\n주기적으로 다른 업종의 대표들과 네트워크를 형성하고 마주 앉습니다.",
  },
  {
    num: "03",
    title: "인증마크",
    desc: "팔라티노 멤버스 인증마크를 1년간\n제품, 매장, 디지털 채널 등에 사용 가이드에 따라 사용할 수 있습니다.",
  },
  {
    num: "04",
    title: "코마케팅 제안",
    desc: "파트너십 매니저가 연 1~2회 귀사에 맞는 협업안을 직접 제안합니다.\n업종이 서로 다른 탑브랜드들끼리 고객을 공유하고, 공동 프로모션을 제안합니다.",
  },
  {
    num: "05",
    title: "브랜드 스토리",
    desc: "대표 인터뷰와 제품 및 역사를 가지고 브랜드 스토리를 만듭니다.\n매거진과 '팔라티노 플랫폼'에 게재되고 자사 채널에서도 쓸 수 있습니다.\n구매력 높은 프리미엄 고객층과 접점이 생겨 시장이 넓어집니다.",
  },
];

export default function BenefitCorporatePage() {
  return (
    <BenefitPage
      cate="Benefits"
      heading="기업멤버 혜택"
      lead={<>선정은 끝이 아니라,<br />증명의 시작입니다.</>}
      benefits={BENEFITS}
      imgBase="benefit/corporate"
      heroSrc="visuals/benefit-corporate"
    />
  );
}
