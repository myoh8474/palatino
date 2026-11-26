import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import { CERT_PROCESS } from "../../data/process";
import { CRITERIA } from "../../data/criteria";
import PanelAccordion from "../../components/motion/PanelAccordion";
import { pageMeta } from "../../config/seo";

export const metadata = pageMeta({ title: "인증개요 | 팔라티노 멤버스", description: "팔라티노 멤버스의 선정 기준은 매출 규모나 가격이 아닙니다. 소비자가 납득할 수 있는 품질·인지도·경영 이력을 가진 탑클래스 브랜드 중 업종별 한 곳을 선정합니다. 선정은 연 1회 진행되며 유효기간은 1년입니다.", path: "/certification/overview/" });

// 줄바꿈은 기획 문구 그대로 (2026-10-28 사용자 요청) — PC에서 한 문단이 한 줄, 셋째 문단은 두 줄
const INTRO_PARAGRAPHS = [
  "팔라티노 멤버스의 선정 기준은 매출 규모나 가격이 아닙니다.",
  "소비자가 납득할 수 있는 품질·인지도·경영 이력을 가진 탑클래스 브랜드 중 업종별 한 곳을 선정합니다.",
  <>선정은 연 1회 진행되며 유효기간은 1년입니다. <br />자격 요건이 변경되거나 기준을 충족하지 못할 경우 자격이 취소됩니다.</>,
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

// 선정 조건·근거 원칙 — 2026-10-19 피드백(진흥원) 문구. 숫자를 그대로 보여 준다.
// 최소 점수: 프리미엄 30점(40점 만점) · 나머지 각 15점(20점 만점) — 2026-10-26 기획 피드백으로 확정
const SELECT_ITEMS = [
  { label: "총점", value: "80점 이상" },
  { label: "프리미엄 영역", value: "30점 이상" },
  { label: "나머지 영역", value: "각 15점 이상" },
  { label: "적격 브랜드가 없으면", value: "그 자리는 비워둡니다" },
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
        tabs={[]}
        wide
        label="Certification"
      >
        {INTRO_PARAGRAPHS.map((p, i) => (
          <p key={i} className="subtitle">{p}</p>
        ))}
      </SubIntro>

      {/* 심사 기준 — 가로 아코디언 (흰 배경, 본문 폭, 화면 높이에 맞춤) */}
      <section className="subSec sec4 fit light" id="criteria">
        <div className="innerWrap">
          <Reveal className="subHead center">
            <div><p className="containerTitle">심사 기준</p></div>
            <div>
            {/* 2026-10-19 피드백: 권위의 근거가 숫자임을 제목에서 */}
            <h2 className="bigCopy">쉽게 얻을 수 있다면, 권위가 아닙니다.<br />네 가지 항목, 100점 만점.</h2></div>
          </Reveal>
          <PanelAccordion
          items={CRITERIA.map((item) => ({
            title: item.title,
            pts: `${item.pts}점`,
            desc: item.desc,
            media: (
              <Media className="bgImg" src={`certification/overview/02_criteria-${item.img}`} label={`${item.title} 이미지`} ratio="4:3">
                <span className="veil" />
              </Media>
            ),
          }))}
        />
        </div>
      </section>

      {/* 선정 조건 + 근거 원칙 — 한 섹션 (2026-10-19 피드백 신설, 2026-10-20 사용자 요청으로 통합)
          위: 숫자 카드 4개 / 아래: 근거 원칙 — "돈을 내면 주는 상"이라는 의심을 먼저 해소 */}
      <SubSec id="condition" gray center label="선정 조건" title="하나라도 모자라면 선정하지 않습니다.">
        <Reveal stagger className="cardGrid col4">
          {SELECT_ITEMS.map((item) => (
            <div className="infoBox stat onLight" key={item.label}>
              <p className="cat">{item.label}</p>
              <h4>{item.value}</h4>
            </div>
          ))}
        </Reveal>
        <Reveal className="evidenceNote">
          <p className="containerTitle">근거 원칙</p>
          <h3>스스로 하는 자랑은 점수가 되지 않습니다.</h3>
          <p>광고·협찬·자사 보도자료는 근거에서 제외합니다.<br />회비와 계약은 선정 이후의 일이며 점수에 반영되지 않습니다.</p>
        </Reveal>
      </SubSec>

      {/* 심사 절차 — 화면 높이에 맞춘 배경 이미지 + 반투명 카드 5단계 */}
      <section className="subSec fullH bgSec" id="process">
        <Media className="bg" src="certification/overview/03_process-bg" label="심사 절차 배경" ratio="16:9" />
        <div className="innerWrap">
          <Reveal className="subHead center">
            <div><p className="containerTitle">심사 절차</p></div>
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

      {/* 선정 주기와 자격 — 1440px 배너(배경 이미지) 안에 왼쪽 두 줄 타이틀 + 오른쪽 카드 4개 */}
      <section className="subSec fullH" id="cycle">
        <div className="innerWrap">
        <div className="bannerBox">
          <Media className="bg" src="certification/overview/04_cycle-bg" label="선정 주기 배너 배경" ratio="9:4" />
        <div className="splitSec mid">
          <Reveal className="splitHead">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="bannerEmblem" src="/images/brand/emblem.png" alt="팔라티노 멤버스 엠블럼" width="600" height="801" />
            <p className="containerTitle">선정 주기와 자격</p>
            <h2 className="bigCopy">선정은 한 번으로 끝나지 않습니다.<br />자격은 매년 다시 심사해 갱신됩니다.</h2>
            {/* 2026-10-19 피드백: 기존 회원 유효기간 중 신청은 다음 갱신 회차 대기 — 손실 회피 카피 */}
            <p className="bannerNote">그동안 같은 업종의 자리는 열리지 않습니다.</p>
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
