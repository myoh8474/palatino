import BenefitPage from "../../components/BenefitPage";

export const metadata = { title: "기업멤버 혜택 | 팔라티노 멤버스" };

// 본문 desc는 2026-10-19 피드백 문구 — 실제로 받는 물건·행사·빈도로 약속 범위를 구체화 (사업개념 v2 기본 혜택과 같은 범위)
const BENEFITS = [
  {
    num: "01",
    title: "선정 및 지위 부여",
    desc: "선정서와 상패, 합동 선정식과 합동 보도자료. 업종별 단 한 곳이라는 사실을 고객 앞에서 보여줄 수 있습니다.",
  },
  {
    num: "02",
    title: "협회 회원 자격",
    desc: "선정과 함께 탑브랜드협회 회원사가 됩니다. 분기마다 다른 업종의 대표들과 마주 앉습니다.",
  },
  {
    num: "03",
    title: "인증마크",
    desc: "팔라티노 멤버스 인증마크를 1년간 제품, 매장, 디지털 채널에 사용 가이드에 따라 쓸 수 있습니다.",
  },
  {
    num: "04",
    title: "코마케팅 제안",
    desc: "파트너십 매니저가 연 1~2회, 귀사에 맞는 협업안을 직접 제안합니다.",
  },
  {
    num: "05",
    title: "브랜드 스토리",
    desc: "대표 인터뷰로 브랜드 스토리 1편을 만듭니다. 매거진과 팔라티노 플랫폼에 게재되고, 자사 채널에서도 쓸 수 있습니다. 구매력이 높은 프리미엄 고객층과 접점이 생깁니다.",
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
