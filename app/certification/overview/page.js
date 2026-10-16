import SubIntro from "../../components/SubIntro";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import { CERT_PROCESS } from "../../data/process";
import PanelAccordion from "../../components/motion/PanelAccordion";

export const metadata = { title: "인증개요 | 팔라티노 멤버스" };

const INTRO_PARAGRAPHS = [
  "팔라티노 멤버스의 선정 기준은 매출 규모나 가격이 아닙니다.",
  "소비자가 납득할 수 있는 품질·인지도·경영 이력을 가진 탑클래스 브랜드 중 업종별 한 곳을 선정합니다.",
  "선정은 연 1회 진행되며 유효기간은 1년입니다. 자격 요건이 변경되거나 기준을 충족하지 못할 경우 자격이 취소됩니다.",
];

const CRITERIA = [
  { img: "품질 평가 이미지", title: "품질", desc: "제품·서비스의 실질적 완성도와 소비자가 납득할 수 있는 수준의 품격을 심사합니다." },
  { img: "경영 철학 이미지", title: "경영 철학", desc: "브랜드를 이끄는 경영 이념과 방향성이 일관성 있게 구현되고 있는지 확인합니다." },
  { img: "시장 신뢰 이미지", title: "시장 신뢰", desc: "시장 내 인지도와 소비자·파트너로부터 쌓아온 평판을 종합적으로 평가합니다." },
  { img: "지속가능성 이미지", title: "지속가능성", desc: "안정적인 업력과 경영 이력을 바탕으로 장기적으로 브랜드를 유지할 수 있는지 검토합니다." },
];

// icon: 카드 우측 상단 아이콘 (24×24 선 아이콘의 path들)
const PROCESS_STEPS = [
  {
    ...CERT_PROCESS[0],
    icon: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></>,
  },
  {
    ...CERT_PROCESS[1],
    icon: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M8.5 11l1.8 1.8 3.4-3.6" /></>,
  },
  {
    ...CERT_PROCESS[2],
    icon: <><path d="M4 4h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-3 2.5V13H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><path d="M20 9h.5A1.5 1.5 0 0 1 22 10.5v5a1.5 1.5 0 0 1-1.5 1.5H19v2.5L16 17h-4" /></>,
  },
  {
    ...CERT_PROCESS[3],
    icon: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 13l2 2 4-4" /></>,
  },
  {
    ...CERT_PROCESS[4],
    icon: <><circle cx="12" cy="9" r="6" /><path d="M8.5 14.2L7 21l5-3 5 3-1.5-6.8" /></>,
  },
];

const CYCLE_ITEMS = [
  { label: "선정 주기", value: "연 1회" },
  { label: "유효기간", value: "1년" },
  { label: "자격 유지", value: "갱신 심사 통과 필요" },
  { label: "자격 취소", value: "요건 변경·기준 미충족 시 취소" },
];

export default function CertificationOverviewPage() {
  return (
    <>
      <SubIntro
        hideTitle
        tabs={[]}
        label="Certification"
      >
        {INTRO_PARAGRAPHS.map((p) => (
          <p key={p} className="subtitle">{p}</p>
        ))}
      </SubIntro>

      {/* 인증 기준 — 가로 아코디언 (흰 배경, 본문 폭, 화면 높이에 맞춤) */}
      <section className="subSec sec4 fit light" id="criteria">
        <div className="innerWrap">
          <Reveal className="subHead center">
            <div><p className="containerTitle">인증 기준</p></div>
            <div>
            {/* 타이틀 문구는 초안 (기존: "팔라티노가 보는 4가지 평가 영역") — 확정 전 검토 필요 */}
            <h2 className="bigCopy">품질부터 지속가능성까지,<br />네 가지 기준으로 브랜드의 품격을 심사합니다.</h2></div>
          </Reveal>
          <PanelAccordion
          items={CRITERIA.map((item, i) => ({
            title: item.title,
            desc: item.desc,
            media: (
              <Media className="bgImg" src={`certification/overview/02_criteria-${i + 1}`} label={item.img} ratio="4:3">
                <span className="veil" />
              </Media>
            ),
          }))}
        />
        </div>
      </section>

      {/* 인증 절차 — 화면 높이에 맞춘 배경 이미지 + 반투명 카드 5단계 */}
      <section className="subSec fullH bgSec" id="process">
        <Media className="bg" src="certification/overview/03_process-bg" label="인증 절차 배경" ratio="16:9" />
        <div className="innerWrap">
          <Reveal className="subHead center">
            <div><p className="containerTitle">인증 절차</p></div>
            <div>
              {/* 타이틀 문구는 초안 (기존: "신청부터 혜택 제공까지") — 확정 전 검토 필요 */}
              <h2 className="bigCopy">신청부터 최종 선정까지,<br />다섯 단계의 심사를 거쳐 팔라티노 멤버스가 됩니다.</h2>
            </div>
          </Reveal>
          <Reveal as="ol" stagger className="glassList">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.t}>
                {i > 0 && (
                  <i className="arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 12h16M14 6l6 6-6 6" />
                    </svg>
                  </i>
                )}
                <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {step.icon}
                </svg>
                <span className="num">0{i + 1}</span>
                <h5>{step.t}</h5>
                <p>{step.d}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 인증 주기와 자격 — 1440px 배너(배경 이미지) 안에 왼쪽 두 줄 타이틀 + 오른쪽 카드 4개 */}
      <section className="subSec fullH" id="cycle">
        <div className="innerWrap">
        <div className="bannerBox">
          <Media className="bg" src="certification/overview/04_cycle-bg" label="인증 주기 배너 배경" ratio="9:4" />
        <div className="splitSec mid">
          <Reveal className="splitHead">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="bannerEmblem" src="/images/brand/emblem.png" alt="팔라티노 멤버스 엠블럼" width="600" height="801" />
            <p className="containerTitle">인증 주기와 자격</p>
            {/* 타이틀 문구는 초안 (기존: "선정 자격은 매년 갱신됩니다") — 확정 전 검토 필요 */}
            <h2 className="bigCopy">선정은 한 번으로 끝나지 않습니다.<br />자격은 매년 다시 심사해 갱신됩니다.</h2>
          </Reveal>
          <Reveal stagger className="cardGrid col2">
            {CYCLE_ITEMS.map((item) => (
              <div className="infoBox stat" key={item.label}>
                <p className="cat">{item.label}</p>
                <h4>{item.value}</h4>
              </div>
            ))}
          </Reveal>
        </div>
        </div>
        </div>
      </section>

    </>
  );
}
