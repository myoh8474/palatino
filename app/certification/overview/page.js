import { Fragment } from "react";
import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import ContactBox from "../../components/ContactBox";

export const metadata = { title: "인증개요 | 팔라티노 멤버스" };

// 임시 문구 — 실제 내용 확정되면 아래 값만 바꾸면 됩니다.
const INTRO_PARAGRAPHS = [
  "팔라티노 인증은 국내 중소·중견기업 브랜드 중, 업종을 대표할 단 하나의 브랜드를 선정하는 절차입니다.",
  "가격이나 규모가 아니라 품질, 경영 철학, 시장 신뢰를 종합적으로 심사해 프리미엄 브랜드로서의 자격을 검증합니다.",
];

const TARGETS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M4 21V8l8-5 8 5v13" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
    title: "국내 중소·중견기업",
    desc: "대기업을 제외한 자체 브랜드 보유 기업",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <circle cx="8.5" cy="10.5" r="1.5" />
        <path d="M21 15l-5-4-4 3-3-2-6 5" />
      </svg>
    ),
    title: "업종 대표 브랜드",
    desc: "각 업종을 대표할 수 있는 단 하나의 브랜드",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
    title: "최소 업력 충족 기업",
    desc: "일정 기간 이상 안정적으로 운영된 브랜드",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3z" />
      </svg>
    ),
    title: "자체 브랜드 보유 기업",
    desc: "OEM이 아닌 고유 브랜드를 운영하는 기업",
  },
];

const PROCESS_STEPS = [
  { n: "01", t: "신청", d: "온라인으로 인증 신청서를 제출합니다." },
  { n: "02", t: "서류 검토", d: "제출 서류의 진위와 자격 요건을 확인합니다." },
  { n: "03", t: "현장 심사", d: "전문위원이 현장을 방문해 실사를 진행합니다." },
  { n: "04", t: "위원회 승인", d: "인증위원회가 최종 심의·의결합니다." },
  { n: "05", t: "인증서 발급", d: "팔라티노 인증서와 인증 표식을 발급합니다." },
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
            <div className="split">
              <div className="ph">
                <svg viewBox="0 0 24 24" fill="none" stroke="#68635A" strokeWidth="1">
                  <path d="M12 3l3 5h5l-4 4 1.5 6L12 15l-5.5 3L8 12 4 8h5z" />
                </svg>
              </div>
              <div className="copy">
                <div className="sec-eyebrow">인증 소개</div>
                <h2 className="sec-title">품격을 증명하는 절차, 팔라티노 인증</h2>
                {INTRO_PARAGRAPHS.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow">인증 대상</div>
            <h2 className="sec-title">이런 기업이 신청할 수 있습니다</h2>
            <div className="feature-row" style={{ gridTemplateColumns: `repeat(${TARGETS.length},1fr)` }}>
              {TARGETS.map((item) => (
                <div className="feature-cell" key={item.title}>
                  <div className="n">{item.icon}</div>
                  <div className="t">{item.title}</div>
                  <div className="d">{item.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow">인증 절차</div>
            <h2 className="sec-title">신청부터 인증서 발급까지</h2>
            <div className="flow flow-tight">
              {PROCESS_STEPS.map((step, i) => (
                <Fragment key={step.n}>
                  <div className="flow-node">
                    <div className="who">{step.n}</div>
                    <div className="val">{step.t}</div>
                    <div className="flow-desc">{step.d}</div>
                  </div>
                  {i < PROCESS_STEPS.length - 1 && <div className="flow-arrow">→</div>}
                </Fragment>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <ContactBox />
          </Reveal>
        </div>
      </section>
    </>
  );
}
