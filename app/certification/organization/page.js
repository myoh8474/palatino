import SubIntro from "../../components/SubIntro";
import SubSec from "../../components/SubSec";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";

export const metadata = { title: "인증조직 | 팔라티노 멤버스" };

const ORG_DEPTS = [
  {
    name: "인증위원회",
    items: ["심사 기준 수립", "최종 인증 의결", "위원 관리"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M12 3v18M6 7l-3 6a3 3 0 006 0L6 7zM18 7l-3 6a3 3 0 006 0L18 7z" />
        <path d="M5 21h14M8 7h8" />
      </svg>
    ),
  },
  {
    name: "심사팀",
    items: ["서류 검토", "현장 실사", "평가 분석"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4-4" />
      </svg>
    ),
  },
  {
    name: "사무국",
    items: ["신청 접수", "인증서 발급", "행정 지원"],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="4" y="3" width="16" height="18" rx="0" />
        <path d="M8 7h8M8 11h8M8 15h5" />
      </svg>
    ),
  },
];

// 임시 문구 — 실제 내용 확정되면 아래 값만 바꾸면 됩니다.
const ROLES = [
  {
    title: "인증위원회",
    desc: "심사 기준을 수립하고 최종 인증 여부를 의결합니다.",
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
    desc: "신청 접수부터 인증서 발급까지 행정 절차를 지원합니다.",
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
  { img: "독립성 대표 이미지 · 4:3", t: "독립성", d: "외부 압력에서 자유로운 독립적 심사를 보장합니다." },
  { img: "전문성 대표 이미지 · 4:3", t: "전문성", d: "업종별 전문 위원이 심사에 참여합니다." },
  { img: "투명성 대표 이미지 · 4:3", t: "투명성", d: "심사 기준과 절차를 투명하게 공개합니다." },
];

const JUDGES = [
  { name: "심사위원 1", org: "팔라티노 인증위원회", field: "브랜드 전략" },
  { name: "심사위원 2", org: "팔라티노 인증위원회", field: "경영 평가" },
  { name: "심사위원 3", org: "팔라티노 인증위원회", field: "품질 인증" },
  { name: "심사위원 4", org: "팔라티노 인증위원회", field: "법무·컴플라이언스" },
];

export default function CertificationOrganizationPage() {
  return (
    <>
      <SubIntro
        hideTitle
        image="visuals/certification-organization"
        tabs={[]}
        label="Organization"
        title="인증조직"
        subtitle={<>인증의 신뢰는 누가, 어떻게 판단하는지에서 시작됩니다.<br />팔라티노 인증을 운영하는 조직과 그 원칙을 소개합니다.</>}
      />

      {/* 조직도 — 흰 배경 섹션, 베이지 박스 */}
      <SubSec id="chart" center label="조직도" title="팔라티노 인증 조직 구성">
        <Reveal>
          <div className="org2-box">
            <div className="org2">
              <div className="org2-top">
                <div className="org2-head">
                  <div className="org2-head-label">위원장</div>
                </div>
              </div>
              <div className="org2-depts-wrap">
                <div className="org2-depts">
                  {ORG_DEPTS.map((dept) => (
                    <div className="org2-dept" key={dept.name}>
                      <div className="org2-dept-head">
                        <div className="org2-dept-name">{dept.name}</div>
                      </div>
                      <div className="org2-dept-items">
                        {dept.items.map((item) => (
                          <div className="org2-dept-item" key={item}>{item}</div>
                        ))}
                      </div>
                    </div>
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

      <SubSec id="principles" gray center label="운영 원칙" title={<>모든 심사는 같은 원칙 위에서 이루어집니다.<br />팔라티노 인증의 네 가지 운영 원칙을 소개합니다.</>}>
        <Reveal stagger className="cardGrid col4">
          {PRINCIPLES.map((p, i) => (
            <div className="card" key={p.t}>
              <Media className="thumb" src={`certification/organization/principle-${i + 1}`} label={p.img.replace(" · 4:3", "")} ratio="4:3" />
              <p className="cat font-inter">0{i + 1}</p>
              <h4>{p.t}</h4>
              <p>{p.d}</p>
            </div>
          ))}
        </Reveal>
      </SubSec>

      <SubSec id="judges" center label="심사위원 소개" title="팔라티노를 심사하는 사람들">
        {/* 2열: 왼쪽 프로필 사진 + 오른쪽 이름·소속·분야 */}
        <Reveal stagger className="judgeList">
          {JUDGES.map((judge, i) => (
            <div className="judgeItem" key={judge.name}>
              <Media className="photo" src={`certification/organization/04_judge-${i + 1}`} label={`${judge.name} 프로필 사진`} ratio="5:6" />
              <div className="info">
                <h4>{judge.name}</h4>
                <dl>
                  <div>
                    <dt>소속</dt>
                    <dd>{judge.org}</dd>
                  </div>
                  <div>
                    <dt>분야</dt>
                    <dd>{judge.field}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </Reveal>
      </SubSec>
    </>
  );
}
