import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import CtaBand from "../../components/CtaBand";
import Media from "../../components/Media";

export const metadata = { title: "인증개요 | 팔라티노 멤버스" };

const INTRO_PARAGRAPHS = [
  "팔라티노 멤버스의 선정 기준은 매출 규모나 가격이 아닙니다.",
  "소비자가 납득할 수 있는 품질·인지도·경영 이력을 가진 탑클래스 브랜드 중 업종별 한 곳을 선정합니다.",
  "선정은 연 1회 진행되며 유효기간은 1년입니다. 자격 요건이 변경되거나 기준을 충족하지 못할 경우 자격이 취소됩니다.",
];

const CRITERIA = [
  { img: "품질 평가 이미지 · 4:3", title: "품질", desc: "제품·서비스의 실질적 완성도와 소비자가 납득할 수 있는 수준의 품격을 심사합니다." },
  { img: "경영 철학 이미지 · 4:3", title: "경영 철학", desc: "브랜드를 이끄는 경영 이념과 방향성이 일관성 있게 구현되고 있는지 확인합니다." },
  { img: "시장 신뢰 이미지 · 4:3", title: "시장 신뢰", desc: "시장 내 인지도와 소비자·파트너로부터 쌓아온 평판을 종합적으로 평가합니다." },
  { img: "지속가능성 이미지 · 4:3", title: "지속가능성", desc: "안정적인 업력과 경영 이력을 바탕으로 장기적으로 브랜드를 유지할 수 있는지 검토합니다." },
];

const PROCESS_STEPS = [
  { n: "01", t: "신청", d: "온라인으로 심사 신청서를 제출합니다.", img: "신청 단계 · 1:1" },
  { n: "02", t: "서류·평판 검증", d: "제출 서류의 진위, 자격 요건, 시장 평판을 확인합니다.", img: "서류 검토 · 1:1" },
  { n: "03", t: "대표자 인터뷰", d: "경영 철학과 브랜드 방향성을 직접 확인합니다.", img: "대표자 인터뷰 · 1:1" },
  { n: "04", t: "전문위원 평가", d: "[확정 필요: 인증위원회 구성] 전문위원단이 종합 평가를 진행합니다.", img: "전문위원 평가 · 1:1" },
  { n: "05", t: "최종 선정", d: "팔라티노의 기준을 충족한 업종별 대표 브랜드로 최종 선정됩니다.", img: "최종 선정 · 1:1" },
];

const CYCLE_ITEMS = [
  { img: "선정 주기 이미지 · 4:3", label: "선정 주기", value: "연 1회" },
  { img: "유효기간 이미지 · 4:3", label: "유효기간", value: "1년" },
  { img: "자격 유지 이미지 · 4:3", label: "자격 유지", value: "갱신 심사 통과 필요" },
  { img: "자격 취소 이미지 · 4:3", label: "자격 취소", value: "요건 변경·기준 미충족 시 취소" },
];

export default function CertificationOverviewPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Certification"
        title="선정의 기준과 절차"
        subtitle="팔라티노가 어떤 기준으로 업종별 대표 브랜드를 선정하는지 안내합니다."
      >
        {INTRO_PARAGRAPHS.map((p) => (
          <p key={p} className="subtitle">{p}</p>
        ))}
      </SubPageHeader>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>인증 기준</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>팔라티노가 보는 4가지 평가 영역</h2>
            <div className="criteria-list">
              {CRITERIA.map((item, i) => (
                <div className="criteria-row" key={item.title}>
                  <div className="criteria-copy">
                    <div className="criteria-num">0{i + 1}</div>
                    <div className="criteria-title">{item.title}</div>
                    <p className="criteria-desc">{item.desc}</p>
                  </div>
                  <div className="criteria-img">
                    <Media className="ph" src={`certification/overview/02_criteria-${i + 1}`} label={item.img} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-fullbg">
        <Media className="section-fullbg-ph" src="certification/overview/03_process-bg" label="인증절차 배경 이미지" ratio="풀블리드" />
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>인증 절차</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>신청부터 혜택 제공까지</h2>
            <div className="process-grid">
              {PROCESS_STEPS.map((step, i) => (
                <div className="process-card" key={step.n}>
                  <Media className="process-img ph" src={`certification/overview/03_process-${i + 1}`} label={step.img} />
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

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow" style={{ textAlign:"center" }}>인증 주기와 자격</div>
            <h2 className="sec-title" style={{ textAlign:"center" }}>선정 자격은 매년 갱신됩니다</h2>
            <div className="target-grid">
              {CYCLE_ITEMS.map((item) => (
                <div className="cycle-card" key={item.label}>
                  <div className="cycle-label">{item.label}</div>
                  <div className="cycle-value">{item.value}</div>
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
