import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";
import JudgeList from "../../components/JudgeList";
import { pageMeta } from "../../config/seo";

export const metadata = pageMeta({ title: "인증조직 | 팔라티노 멤버스", description: "선정의 신뢰는 누가, 어떻게 판단하는지에서 시작됩니다. 팔라티노 멤버스를 심사하는 조직과 그 원칙을 소개합니다.", path: "/certification/organization/" });

// 조직도 — 임시안(2026-10-16). 기획서 인증 절차(신청 → 서류·평판 검증 → 대표자 인터뷰 → 전문위원 평가 → 최종 선정) 기준으로 구성.
// 실제 조직 구성은 확정 필요. 독립성·외부 위원 등 확인되지 않은 표현은 쓰지 않는다.
// 조직명은 자격 이름에 맞춰 "인증위원회" → "심사위원회"(2026-10-19 피드백, 명칭 확정 필요)
const ORG_COMMITTEE = { name: "심사위원회", tag: "의결", items: ["심사 기준 수립·개정", "최종 선정 의결", "위원 위촉·관리"] };
const ORG_UNITS = [
  { name: "업종별 전문위원단", tag: "평가", items: ["업종별 평가 기준 자문", "전문위원 평가 수행", "평가 의견서 제출"] },
  { name: "심사팀", tag: "검증", items: ["서류·평판 검증", "대표자 인터뷰", "현장 실사", "평가 결과 분석·보고"] },
  { name: "사무국", tag: "운영", items: ["신청 접수·일정 관리", "선정서 발급·갱신 안내", "기업멤버 행정 지원"] },
];

function OrgUnit({ unit, className = "" }) {
  return (
    <div className={`org2-dept${className ? ` ${className}` : ""}`}>
      <div className="org2-dept-head">
        <span className="org2-tag">{unit.tag}</span>
        <div className="org2-dept-name">{unit.name}</div>
      </div>
      <div className="org2-dept-items">
        {unit.items.map((item) => (
          <div className="org2-dept-item" key={item}>{item}</div>
        ))}
      </div>
    </div>
  );
}

// 임시 문구 — 실제 내용 확정되면 아래 값만 바꾸면 됩니다.
const ROLES = [
  {
    title: "심사위원회",
    desc: "심사 기준을 수립하고 최종 선정 여부를 의결합니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M12 3v18M6 7l-3 6a3 3 0 006 0L6 7zM18 7l-3 6a3 3 0 006 0L18 7z" />
        <path d="M5 21h14M8 7h8" />
      </svg>
    ),
  },
  {
    title: "심사팀",
    desc: "서류 검토와 현장 실사를 담당하는 전문 심사 인력입니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4-4" />
      </svg>
    ),
  },
  {
    title: "사무국",
    desc: "신청 접수부터 선정서 발급까지 행정 절차를 지원합니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="4" y="3" width="16" height="18" rx="0" />
        <path d="M8 7h8M8 11h8M8 15h5" />
      </svg>
    ),
  },
];

const PRINCIPLES = [
  { img: "공정성 대표 이미지 · 4:3", t: "공정성", d: "모든 신청 기업에게 동일한 기준을 적용합니다." },
  // 02·04 설명은 2026-10-19 피드백 문구
  { img: "독립성 대표 이미지 · 4:3", t: "독립성", d: "심사 담당자와 승인자를 분리하고, 이해관계자는 심사에서 빠집니다." },
  { img: "전문성 대표 이미지 · 4:3", t: "전문성", d: "업종별 전문 위원이 심사에 참여합니다." },
  // [심사 기준서 받기] — 배포할 기준서 파일·배점표가 아직 없어 누를 수 없는 텍스트 버튼으로 둔다(2026-10-28 화면의 확정 필요 안내 문구는 삭제). 파일이 생기면 href를 연결
  { img: "투명성 대표 이미지 · 4:3", t: "투명성", d: "심사 기준과 배점, 선정 조건을 모두 공개합니다.", action: { label: "심사 기준서 받기" } },
];

// 심사위원 — 2026-10-26 기획 피드백: 위원장(학력·약력) + 위원 1~4(이름·학력·약력). 항목: [기간, 내용]. 화면은 JudgeList
const CHAIR = {
  role: "심사위원장",
  name: "권태신",
  photo: null, // 2026-11-30 사용자 요청: 사진·사진 자리 일단 뺌 (다시 넣을 때 "certification/organization/04_judge-chair")
  // 대표 경력 3줄 (2026-10-26 사용자 선택 시안)
  summary: ["전 전국경제인연합회 상근부회장", "전 국무총리실 실장", "전 경제협력개발기구(OECD) 대한민국 대표부 대사"],
  edu: [
    ["~2001", "카스비즈니스스쿨 경영학 석사"],
    ["~1982", "밴더빌트대학교 대학원 경제학 석사"],
    ["~1975", "서울대학교 대학원 경제학 석사"],
    ["~1972", "서울대학교 경제학 학사"],
    ["~1968", "경북고등학교"],
  ],
  career: [
    ["2017.02.~2023.02.", "전국경제인연합회 상근부회장"],
    ["2014.03.~", "한국경제연구원 원장"],
    ["2011~2013", "국가경쟁력강화위원회 부위원장"],
    ["2009.01.~2010.08.", "국무총리실 실장"],
    ["2006.05.", "주 경제협력개발기구(OECD) 대한민국 대표부 대사"],
    ["2005.07.", "재정경제부 차관"],
    ["2004.06.", "대통령비서실 정책기획수석실 정책기획비서관"],
    ["2003", "재정경제부 국제업무정책관"],
    ["2002", "재정경제부 국제금융국장"],
    ["2001", "대통령비서실 산업통신비서관"],
    ["1998", "주영국 대사관 재경관"],
    ["1998", "재정경제부 국제금융심의관"],
    ["1998", "재정경제부 부총리 겸 재정경제부장관 비서실장"],
    ["1997", "대통령비서실 경쟁력기획단 부이사관"],
    ["1994", "재정경제원 증권제도담당관"],
    ["1976", "제19회 행정고시 합격"],
  ],
};
// 위원 1~4: 이름·학력·약력 확정 전 — 사진은 기존 임시 이미지
// 2026-11-30 사용자 요청: 화면에는 위원장(권태신)만 보이고 위원 1~4는 숨김. 확정되면 hidden을 지우면 다시 보인다
const JUDGES = [
  CHAIR,
  ...[1, 2, 3, 4].map((n) => ({ role: "심사위원", name: "", photo: `certification/organization/04_judge-${n}`, summary: [], edu: [], career: [], hidden: true })),
]
  .map((j, i) => ({ ...j, role: i === 0 ? j.role : `${j.role} ${i}` }))
  .filter((j) => !j.hidden);


export default function CertificationOrganizationPage() {
  return (
    <>
      <SubIntro
        image="visuals/certification-organization"
        tabs={[]}
        label="Organization"
        title="인증조직"
        subtitle={<>선정의 신뢰는 누가, 어떻게 판단하는지에서 시작됩니다. <br />팔라티노 멤버스를 심사하는 조직과 그 원칙을 소개합니다.</>}
      />

      {/* 조직도 — 흰 배경 섹션, 베이지 박스 */}
      <SubSec id="chart" center label="조직도" title="팔라티노 멤버스 심사 조직 구성">
        <Reveal>
          <div className="org2-box">
            <div className="org2">
              <div className="org2-top">
                <div className="org2-head">
                  <div className="org2-head-label">위원장</div>
                </div>
              </div>
              {/* 2단: 인증위원회 (의결) */}
              <div className="org2-mid">
                <OrgUnit unit={ORG_COMMITTEE} className="is-committee" />
              </div>
              {/* 3단: 평가 · 검증 · 운영 */}
              <div className="org2-depts-wrap">
                <div className="org2-depts">
                  {ORG_UNITS.map((unit) => (
                    <OrgUnit unit={unit} key={unit.name} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </SubSec>

      <SubSec id="roles" className="fullH" center label="조직별 역할" title="각 조직이 맡는 일">
        <Reveal stagger className="cardGrid">
          {ROLES.map((role, i) => (
            <div className="infoBox roleCard" key={role.title}>
              <Media className="thumb" src={`certification/organization/02_role-${i + 1}`} label={`${role.title} 대표 이미지`} ratio="3:2" />
              <div className="body">
                <div className="ico">{role.icon}</div>
                <h4>{role.title}</h4>
                <p>{role.desc}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </SubSec>

      <SubSec id="principles" gray center label="운영 원칙" title={<>모든 심사는 같은 원칙 위에서 이루어집니다.<br />팔라티노 멤버스 심사의 네 가지 운영 원칙을 소개합니다.</>}>
        <Reveal stagger className="cardGrid col4">
          {PRINCIPLES.map((p, i) => (
            <div className="card" key={p.t}>
              <Media className="thumb" src={`certification/organization/principle-${i + 1}`} label={p.img.replace(" · 4:3", "")} ratio="4:3" />
              <p className="cat font-inter">0{i + 1}</p>
              <h4>{p.t}</h4>
              <p>{p.d}</p>
              {p.action && (
                <span className="moreBtn cardAction is-disabled" aria-disabled="true">
                  {p.action.label}
                  <i className="arr" />
                </span>
              )}
            </div>
          ))}
        </Reveal>
      </SubSec>

      <SubSec id="judges" center label="심사위원 소개" title="브랜드의 시간을 심사하는 사람들">
        {/* 리스트: 한 사람이 한 줄, "약력 보기"로 학력·약력 펼침/닫힘 (2026-10-26 사용자 선택 시안) */}
        <Reveal>
          <JudgeList judges={JUDGES} />
        </Reveal>
      </SubSec>
    </>
  );
}
