import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import CtaBand from "../../components/CtaBand";

export const metadata = { title: "인증개요 | 팔라티노 멤버스" };

// 임시 문구 — 실제 내용 확정되면 아래 값만 바꾸면 됩니다.
const INTRO_PARAGRAPHS = [
  "팔라티노 인증은 국내 중소·중견기업 브랜드 중, 업종을 대표할 단 하나의 브랜드를 선정하는 절차입니다.",
  "가격이나 규모가 아니라 품질, 경영 철학, 시장 신뢰를 종합적으로 심사해 프리미엄 브랜드로서의 자격을 검증합니다.",
];

const TARGETS = [
  {
    img: "신청 자격 대표 이미지 · 4:3",
    title: "국내 중소·중견기업",
    desc: "대기업을 제외한 자체 브랜드 보유 기업",
  },
  {
    img: "업종 대표 브랜드 이미지 · 4:3",
    title: "업종 대표 브랜드",
    desc: "각 업종을 대표할 수 있는 단 하나의 브랜드",
  },
  {
    img: "업력 안정성 이미지 · 4:3",
    title: "최소 업력 충족 기업",
    desc: "일정 기간 이상 안정적으로 운영된 브랜드",
  },
  {
    img: "자체 브랜드 이미지 · 4:3",
    title: "자체 브랜드 보유 기업",
    desc: "OEM이 아닌 고유 브랜드를 운영하는 기업",
  },
];

const PROCESS_STEPS = [
  { n: "01", t: "신청", d: "온라인으로 인증 신청서를 제출합니다.", img: "신청 단계 이미지 · 1:1" },
  { n: "02", t: "서류 검토", d: "제출 서류의 진위와 자격 요건을 확인합니다.", img: "서류 검토 이미지 · 1:1" },
  { n: "03", t: "현장 심사", d: "전문위원이 현장을 방문해 실사를 진행합니다.", img: "현장 심사 이미지 · 1:1" },
  { n: "04", t: "위원회 승인", d: "인증위원회가 최종 심의·의결합니다.", img: "위원회 심의 이미지 · 1:1" },
  { n: "05", t: "인증서 발급", d: "팔라티노 인증서와 인증 표식을 발급합니다.", img: "인증서 발급 이미지 · 1:1" },
];

export default function CertificationOverviewPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Certification"
        title="인증개요"
        subtitle="팔라티노 인증이 무엇이며, 어떤 절차로 진행되는지 안내합니다."
      />

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow">인증 소개</div>
            <h2 className="sec-title">품격을 증명하는 절차, 팔라티노 인증</h2>
            {INTRO_PARAGRAPHS.map((p) => (
              <p key={p} style={{ marginTop:"16px", fontSize:"var(--t-lead)", color:"var(--text-muted)", lineHeight:1.8 }}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>인증 대상</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>이런 기업이 신청할 수 있습니다</h2>
            <div className="target-grid">
              {TARGETS.map((item) => (
                <div className="target-card" key={item.title}>
                  <div className="target-img ph"><span>[이미지] {item.img}</span></div>
                  <div className="target-body">
                    <div className="target-title">{item.title}</div>
                    <div className="target-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>인증 절차</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>신청부터 인증서 발급까지</h2>
            <div className="process-grid">
              {PROCESS_STEPS.map((step, i) => (
                <div className="process-card" key={step.n}>
                  <div className="process-img ph"><span>[이미지] {step.img}</span></div>
                  <div className="process-body">
                    <div className="process-num">{step.n}</div>
                    <div className="process-title">{step.t}</div>
                    <div className="process-desc">{step.d}</div>
                  </div>
                  {i < PROCESS_STEPS.length - 1 && <div className="process-arrow">→</div>}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
