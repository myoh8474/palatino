import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";
import PartnerContactBand from "../../components/PartnerContactBand";
import Media from "../../components/Media";

export const metadata = { title: "한국프리미엄브랜드진흥원 | 팔라티노 멤버스" };

const FEATURES = [
  { img: "업종별 자문단", t: "업종별 전문 자문단 운영" },
  { img: "평가 기준 설계", t: "정량·정성 평가 기준 동시 설계" },
  { img: "기준 재검토", t: "매년 기준 재검토·갱신" },
];

const ACTIVITIES = [
  { img: "평가 기준 연구", t: "프리미엄 브랜드 평가 기준 연구·개발" },
  { img: "심사위원단 운영", t: "업종별 심사위원단 구성 및 운영" },
  { img: "사후 관리", t: "인증 기업 사후 관리 및 갱신 심사" },
];

export default function PremiumInstitutePage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Partners"
        supertitle="한국프리미엄브랜드진흥원"
        title="인증 기준의 설계자"
        subtitle="팔라티노 인증의 심사 기준과 절차를 설계하고, 심사 운영·회원 관리·브랜드 콘텐츠를 구체화합니다."
      />

      <SubSec
        id="about"
        gray
        label="기관 소개"
        title={<>심사 운영과 사업 실행을<br />담당합니다</>}
        lead="팔라티노 멤버스의 사업 주관 및 실행 조직입니다. 심사 운영, 회원 관리, 브랜드 콘텐츠, 프로모션 운영을 구체화합니다."
      >
        <Reveal>
          <Media className="wideThumb" src="partners/premium-institute/02_about" label="기관 소개 이미지" ratio="21:9" />
        </Reveal>
      </SubSec>

      <SubSec id="feature" label="주요 특징" title="다른 기관과 다른 점">
        <Reveal stagger className="cardGrid">
          {FEATURES.map((f, i) => (
            <div className="card" key={f.t}>
              <Media className="thumb" src={`partners/premium-institute/03_feature-${i + 1}`} label={f.img} ratio="4:3" />
              <p className="cat font-inter">0{i + 1}</p>
              <h4>{f.t}</h4>
            </div>
          ))}
        </Reveal>
      </SubSec>

      <SubSec id="activity" gray label="하고 있는 일" title="주요 활동">
        <Reveal stagger className="cardGrid">
          {ACTIVITIES.map((a, i) => (
            <div className="card" key={a.t}>
              <Media className="thumb" src={`partners/premium-institute/04_activity-${i + 1}`} label={a.img} ratio="4:3" />
              <p className="cat font-inter">0{i + 1}</p>
              <h4>{a.t}</h4>
            </div>
          ))}
        </Reveal>
      </SubSec>

      <PartnerContactBand
        orgName="한국프리미엄브랜드진흥원"
        desc="심사 기준·절차 및 사업 협력에 관해 문의하세요."
        contact="홍길동 팀장"
        email="info@kpbi.or.kr"
        phone="02-000-0000"
      />
    </>
  );
}
