import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import { pageMeta } from "../../config/seo";

// 2026-10-26 기획 피드백: 기관명 "대한민국 탑브랜드협회", 상단에 "주최" 표시, "K브랜드" → "K-브랜드"
export const metadata = pageMeta({ title: "대한민국 탑브랜드협회 | 팔라티노 멤버스", description: "탑브랜드 기업 대표들의 모임이자 팔라티노 멤버스 프로젝트의 주최 조직입니다.", path: "/partners/topbrand/" });

const FEATURES = [
  { img: "프로젝트 주최", t: "K-브랜드 결집의 취지를 제시하는 주최 조직", d: "개별 기업의 경쟁이 아닌, K-브랜드 전체의 신뢰를 높이는 방향을 이끕니다." },
  { img: "경영 교류", t: "업종을 넘나드는 대표자 교류와 공동 활동", d: "같은 목표를 가진 대표자들이 모여 경험을 나누고 함께 행동합니다." },
  { img: "코마케팅", t: "회원사 간 코마케팅·제휴 기회 연결", d: "업종이 달라도, 같은 고객을 함께 만나는 협업을 만듭니다." },
];

// 활동 01·03은 2026-10-19 피드백 문구 — 기준 설계·선정은 진흥원 역할이라 협회는 주최·대표로
const ACTIVITIES = [
  { img: "프로젝트 운영", t: "팔라티노 멤버스 프로젝트 주최·운영", d: "프로젝트를 주최하고, K-브랜드 결집의 취지와 방향을 대표합니다." },
  { img: "교류회", t: "회원사 대표자 교류회 분기 1회 운영", d: "분기마다 회원사 대표자가 모여 현안을 논의하고 관계를 심화합니다." },
  { img: "코마케팅 제안", t: "회원사 간 코마케팅 제안", d: "파트너십 매니저가 연 1~2회, 귀사에 맞는 협업안을 직접 제안합니다." },
];

export default function TopbrandPage() {
  return (
    <>
      <SubIntro
        image="visuals/partners-topbrand"
        tabs={[]}
        role="주최"
        title="대한민국 탑브랜드협회"
        subtitle="탑브랜드 기업 대표들의 모임이자 팔라티노 멤버스 프로젝트의 주최 조직입니다."
      >
        <p className="subtitle">팔라티노 멤버스로 선정된 기업에 한해 <br /><span className="nowrap">&apos;대한민국 탑브랜드협회&apos;</span> 회원사 자격이 부여됩니다.</p>
        <p className="subtitle">협회는 K-브랜드로 결집한 기업들이 함께 교류하고 시장을 넓혀가는 기반을 제공합니다.</p>
      </SubIntro>

      {/* 기관 소개 — 와이드 이미지 위 가운데에 문구 */}
      <section className="subSec gray" id="about">
        <div className="innerWrap">
          <Reveal className="originBanner is-center">
            <Media className="originBanner-bg" src="partners/topbrand/02_about" label="기관 소개 이미지" ratio="21:9" />
            <div className="originBanner-text">
              <p className="containerTitle">기관 소개</p>
              <h2 className="bigCopy">기업 대표들이 함께 만드는<br />K-브랜드 네트워크</h2>
              <p className="lead">
                팔라티노 멤버스 프로젝트를 주최하는 조직으로,<br />탑브랜드 대표들이 함께 모여 경영 경험을 나누고 코마케팅과 제휴를 전개합니다.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 제목은 아래 세 특징(주최 조직의 취지 · 대표자 교류 · 코마케팅)을 묶은 문구 — 2026-10-16 "다른 기관과 다른 점"에서 변경 */}
      <SubSec id="feature" center label="주요 특징" title={<>개별 기업의 경쟁을 넘어,<br />K-브랜드가 함께 성장하는 방식</>}>
        <Reveal stagger className="cardGrid">
          {FEATURES.map((f, i) => (
            <div className="card" key={f.t}>
              <Media className="thumb" src={`partners/topbrand/03_feature-${i + 1}`} label={f.img} ratio="4:3" />
              <p className="cat font-inter">0{i + 1}</p>
              <h4>{f.t}</h4>
              <p>{f.d}</p>
            </div>
          ))}
        </Reveal>
      </SubSec>

      {/* 라벨·제목은 진흥원과 같은 체계: 라벨 "주요 활동" + 세 활동을 묶은 제목 (2026-10-16) */}
      <SubSec id="activity" gray center label="주요 활동" title={<>프로젝트를 이끌고, 대표자를 잇고,<br />함께 시장을 넓힙니다</>}>
        <Reveal stagger className="cardGrid">
          {ACTIVITIES.map((a, i) => (
            <div className="card" key={a.t}>
              <Media className="thumb" src={`partners/topbrand/04_activity-${i + 1}`} label={a.img} ratio="4:3" />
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
