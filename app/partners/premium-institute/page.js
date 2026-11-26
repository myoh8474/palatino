import SubIntro from "../../components/SubIntro";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import WidenImage from "../../components/motion/WidenImage";
import ImageMarquee from "../../components/motion/ImageMarquee";
import PinnedEssay from "../../components/motion/PinnedEssay";
import { pageMeta } from "../../config/seo";

export const metadata = pageMeta({ title: "한국 프리미엄브랜드 진흥원 | 팔라티노 멤버스", description: "한국 프리미엄브랜드 진흥원은 팔라티노 멤버스의 선정 기준을 만들고, 그 기준으로 심사하며, 선정 이후의 활동까지 책임집니다.", path: "/partners/premium-institute/" });

// 특징 설명 d는 2026-10-19 피드백 문구
const FEATURES = [
  { img: "업종별 자문단", t: "업종별 전문 자문단 운영", d: "각 분야를 아는 전문가가 심사 기준을 자문합니다." },
  { img: "평가 기준 설계", t: "정량·정성 평가 기준 동시 설계", d: "점수로 확인하고, 자료로 확인합니다. 4개 영역 100점 배점과 함께, 브랜드의 철학과 시장의 신뢰를 함께 검토합니다." },
  { img: "기준 재검토", t: "매년 기준 재검토·갱신", d: "매년 시장과 고객의 변화를 반영해 기준을 다시 검토하고, 그 기준으로 선정 브랜드의 자격을 다시 묻습니다." },
];

// 주요 활동 설명 d는 임시 초안(2026-10-16) — 실제 활동 내용 확정 후 교체. 수치·외부 위원·독립성 등 확인되지 않은 내용은 넣지 않는다.
const ACTIVITIES = [
  { img: "평가 기준 연구", t: "프리미엄 브랜드 평가 기준 연구·개발", d: "업종별 시장 환경과 소비자 인식을 살펴 프리미엄 브랜드를 판단하는 평가 항목을 연구하고, 실제 심사에 적용할 수 있는 기준으로 정리합니다." },
  { img: "심사위원단 운영", t: "업종별 심사위원단 구성 및 운영", d: "업종의 특성을 이해하는 전문가로 심사위원단을 꾸리고, 모든 신청 기업이 같은 기준으로 평가받도록 심사 과정을 운영합니다." },
  { img: "사후 관리", t: "선정 브랜드 사후 관리 및 갱신 심사", d: "선정 이후에도 선정 브랜드가 기준을 지켜 가는지 살피고, 매년 갱신 심사를 통해 자격을 다시 확인합니다." },
];

// 흐르는 사진 띠 — 이 페이지의 사진들
const STRIP = [
  { src: "partners/premium-institute/02_about", label: "기관 소개" },
  ...FEATURES.map((f, i) => ({ src: `partners/premium-institute/03_feature-${i + 1}`, label: f.img })),
  ...ACTIVITIES.map((a, i) => ({ src: `partners/premium-institute/04_activity-${i + 1}`, label: a.img })),
];

export default function PremiumInstitutePage() {
  return (
    <>
      <SubIntro
        tabs={[]}
        wide
        image="visuals/partners-premium-institute"
        role="주관"
        // 2026-10-26 기획 시안 문구, 줄바꿈은 2026-10-28 사용자 요청(PC 4줄, 휴대폰은 줄바꿈 무시) (기관명 띄어쓰기는 사이트 표기 "한국 프리미엄브랜드 진흥원")
        subtitle={<>&apos;한국 프리미엄브랜드 진흥원&apos;은 <span className="nowrap">&apos;팔라티노 멤버스&apos;</span>의 선정 기준을 만들고, <br />그 기준으로 심사하며, 선정 이후의 활동까지 책임집니다.</>}
      >
        <p className="subtitle">또한, 최종 목표인 공동의 <span className="nowrap">K-브랜드(팔라티노 멤버스)</span>로 <br />세계진출을 주관합니다.</p>
      </SubIntro>

      {/* 기관 소개 — 좁은 이미지가 본문 폭으로 넓어지고 문장이 떠오름 */}
      <section className="subSec" id="about">
        <div className="innerWrap">
          <WidenImage
            title={<>기준을 만들고,<br />그 기준을 지킵니다.</>}
            // 기존 역할 범위를 풀어 쓴 초안 (2026-10-16 사용자 선택 A안), 용어는 2026-10-19 피드백대로 — 실제 운영 방식과 맞는지 확인 필요
            lines={[
              "한국 프리미엄브랜드 진흥원은 팔라티노 멤버스의 사업을 주관하고 실행하는 조직입니다.",
              "팔라티노 멤버스 선정이 일관된 기준 위에서 운영되도록 심사 기준과 절차를 설계하고, 심사 과정 전반을 운영합니다.",
              "선정된 기업멤버의 회원 관리부터 브랜드 콘텐츠 제작, 프로모션 운영까지",
              "선정 이후의 활동이 실제 브랜드 가치로 이어지도록 만듭니다.",
            ]}
            media={<Media src="partners/premium-institute/02_about" label="기관 소개 이미지" ratio="21:9" />}
          />
        </div>
      </section>

      {/* 흐르는 사진 띠 */}
      <ImageMarquee items={STRIP} />

      {/* 주요 특징 — 위 제목, 아래 3열 카드 */}
      <section className="subSec fullH roleFit" id="feature">
        <div className="innerWrap roleSec">
          <Reveal className="roleHead">
            <p className="roleEn">주요 특징</p>
            {/* 아래 세 특징(자문단·정량·정성 기준·매년 재검토)을 받는 제목 — 특징 확정 시 함께 확인 (2026-10-16 사용자 선택 A안) */}
            <h2 className="roleTitle">업종의 차이를 이해하고,<br />시간이 지나도 흔들리지 않는<br />기준을 만드는 방식</h2>
          </Reveal>
          <Reveal as="ol" stagger className="roleCards">
            {FEATURES.map((f, i) => (
              <li className="roleCard" key={f.t}>
                <span className="roleNum">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 주요 활동 — 고정된 화면에서 왼쪽 이미지가 바뀌고 오른쪽 글이 채워짐 */}
      <PinnedEssay
        // 라벨·제목은 탑브랜드협회와 같은 체계: 라벨 "주요 활동" + 세 활동을 묶은 제목 (2026-10-16)
        en="주요 활동"
        title={<>기준을 연구하고, 심사를 운영하고,<br />자격을 관리합니다</>}
        items={ACTIVITIES.map((a, i) => ({
          title: a.t,
          desc: a.d,
          media: <Media src={`partners/premium-institute/04_activity-${i + 1}`} label={a.img} ratio="4:5" />,
        }))}
      />
    </>
  );
}
