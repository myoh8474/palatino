import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import { pageMeta } from "../../config/seo";

// 한국경제인협회 국제경영원 — 주관 기관 (2026-10-26 사용자 요청으로 신설). 구성은 대한민국 탑브랜드협회 페이지와 같음.
// 인트로는 시안 문구를 두 줄로 줄이고, 원문은 기관 소개에. 주요 특징·주요 활동은 2026-11-30 임시 문구. 이미지는 사용자 제공 사진 중에서 임시 배정.
export const metadata = pageMeta({ title: "한국경제인협회 국제경영원 | 팔라티노 멤버스", description: "한국경제인협회 국제경영원은 한경협 산하 경영·경제교육기관으로, 한국 프리미엄브랜드 진흥원과 함께 선정 기준을 만들고 심사합니다.", path: "/partners/international-management/" });

// 주요 특징·주요 활동: 2026-11-30 임시 문구(사용자 요청) — 기관 소개(시안 원문)에 있는 사실만 풀어 씀. 기관 확인 후 교체.
// 근거가 없는 항목은 화면에 [확정 필요]로 표시한다.
const FEATURES_TITLE = "기업의 내일을 이끌 사람을 키웁니다";
const FEATURES = [
  { img: "경영·경제교육기관", t: "한경협 산하 경영·경제교육기관", d: "대한민국 대표 경제단체인 한경협(전경련)의 산하기관으로, 기업 현장에 필요한 경영·경제교육을 이어 갑니다." },
  { img: "전문경영인 양성", t: "초일류 기업을 위한 전문경영인 양성", d: "초일류 기업이 필요로 하는 전문경영인을 길러, 기업 경영의 다음 단계를 준비합니다." },
  { img: "핵심 인재 육성", t: "핵심역량을 갖춘 인재 육성", d: "핵심역량을 갖춘 인재를 양성해 한국경제(K-브랜드)의 도약을 선도합니다." },
];

const ACTIVITIES_TITLE = "팔라티노 멤버스의 기준을 함께 세웁니다";
const ACTIVITIES = [
  { img: "선정 기준 수립", t: "팔라티노 멤버스 선정 기준 수립", d: "한국 프리미엄브랜드 진흥원과 함께 팔라티노 멤버스의 선정 기준을 만듭니다." },
  { img: "기업 심사", t: "신청 기업 심사", d: "함께 만든 기준에 따라 신청 기업을 심사합니다." },
  // 활동 03 "선정 기업 경영 교육 연계"는 근거가 없어 [확정 필요] 표시와 함께 뺌 (2026-11-30). 확인되면 다시 추가
];

export default function InternationalManagementPage() {
  return (
    <>
      <SubIntro
        image="visuals/partners-international-management"
        tabs={[]}
        role="주관"
        title="한국경제인협회 국제경영원"
        // 진흥원 페이지와 같은 두 줄 한 장면 — 기획 시안 문구를 줄인 것 (2026-10-26 사용자 요청). 원문 전체는 아래 기관 소개에
        subtitle={<>한국경제인협회 국제경영원은 한경협 산하 경영·경제교육기관으로,<br />한국 프리미엄브랜드 진흥원과 함께 선정 기준을 만들고 심사합니다.</>}
      />

      {/* 기관 소개 — 와이드 이미지 위 가운데에 문구 (탑브랜드협회와 같은 형식) */}
      {/* 섹션 바탕은 흰색 (크림색 gray 삭제 — 2026-10-26 사용자 요청) */}
      <section className="subSec" id="about">
        <div className="innerWrap">
          <Reveal className="originBanner is-center">
            <Media className="originBanner-bg" src="partners/international-management/02_about" label="기관 소개 이미지" ratio="21:9" />
            <div className="originBanner-text">
              <p className="containerTitle">기관 소개</p>
              {/* 기획 시안 문구 원문 (인트로에서 줄인 내용을 여기서 풀어 씀) */}
              <h2 className="bigCopy">대한민국을 대표하는<br />경영·경제교육기관</h2>
              <p className="lead">
                &apos;한국경제인협회 국제경영원&apos;은 대한민국 최고의 경제단체인 &apos;한경협(전경련)&apos;의 산하기관이며, 대한민국을 대표하는 경영·경제교육기관으로 초일류 기업이 필요로 하는 전문경영인과 핵심역량을 갖춘 인재를 양성하여 <span className="nowrap">한국경제(K-브랜드)</span>의 도약을 선도해 나가는 곳입니다.
              </p>
              <p className="lead">
                한국 프리미엄브랜드 진흥원과 함께 <span className="nowrap">&apos;팔라티노 멤버스&apos;</span>의 선정 기준을 만들고, 그 기준으로 심사를 진행합니다.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <SubSec id="feature" center label="주요 특징" title={FEATURES_TITLE}>
        <Reveal stagger className="cardGrid">
          {FEATURES.map((f, i) => (
            <div className="card" key={f.t}>
              <Media className="thumb" src={`partners/international-management/03_feature-${i + 1}`} label={f.img} ratio="4:3" />
              <p className="cat font-inter">0{i + 1}</p>
              <h4>{f.t}</h4>
              <p>{f.d}</p>
            </div>
          ))}
        </Reveal>
      </SubSec>

      <SubSec id="activity" gray center label="주요 활동" title={ACTIVITIES_TITLE}>
        <Reveal stagger className="cardGrid">
          {ACTIVITIES.map((a, i) => (
            <div className="card" key={a.t}>
              <Media className="thumb" src={`partners/international-management/04_activity-${i + 1}`} label={a.img} ratio="4:3" />
              <p className="cat font-inter">0{i + 1}</p>
              <h4>{a.t}</h4>
              <p>{a.d}</p>
            </div>
          ))}
        </Reveal>
      </SubSec>
    </>
  );
}
