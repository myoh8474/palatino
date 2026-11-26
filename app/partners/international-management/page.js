import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import { pageMeta } from "../../config/seo";

// 한국경제인협회 국제경영원 — 주관 기관 (2026-10-26 사용자 요청으로 신설). 구성은 대한민국 탑브랜드협회 페이지와 같음.
// 인트로는 시안 문구를 두 줄로 줄이고, 원문은 기관 소개에. 주요 특징·주요 활동은 [내용 필요]. 이미지는 사용자 제공 사진 중에서 임시 배정.
export const metadata = pageMeta({ title: "한국경제인협회 국제경영원 | 팔라티노 멤버스", description: "한국경제인협회 국제경영원은 한경협 산하 경영·경제교육기관으로, 한국 프리미엄브랜드 진흥원과 함께 선정 기준을 만들고 심사합니다.", path: "/partners/international-management/" });

const TBD = "[내용 필요]";

const FEATURES = [1, 2, 3].map((n) => ({ img: `주요 특징 ${n}`, t: `${TBD} 주요 특징 ${n} 제목`, d: `${TBD} 주요 특징 ${n} 설명` }));
const ACTIVITIES = [1, 2, 3].map((n) => ({ img: `주요 활동 ${n}`, t: `${TBD} 주요 활동 ${n} 제목`, d: `${TBD} 주요 활동 ${n} 설명` }));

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

      <SubSec id="feature" center label="주요 특징" title={`${TBD} 주요 특징 제목`}>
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

      <SubSec id="activity" gray center label="주요 활동" title={`${TBD} 주요 활동 제목`}>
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
