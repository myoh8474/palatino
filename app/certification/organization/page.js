import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import ContactBox from "../../components/ContactBox";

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
  { title: "인증위원회", desc: "심사 기준을 수립하고 최종 인증 여부를 의결합니다." },
  { title: "심사팀", desc: "서류 검토와 현장 실사를 담당하는 전문 심사 인력입니다." },
  { title: "사무국", desc: "신청 접수부터 인증서 발급까지 행정 절차를 지원합니다." },
];

const PRINCIPLES = [
  {
    n: "01",
    t: "공정성",
    d: "모든 신청 기업에게 동일한 기준을 적용합니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 3v18M6 7l-3 6a3 3 0 006 0l-3-6zM18 7l-3 6a3 3 0 006 0l-3-6z" />
        <path d="M5 21h14M8 7h8" />
      </svg>
    ),
  },
  {
    n: "02",
    t: "독립성",
    d: "외부 압력에서 자유로운 독립적 심사를 보장합니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </svg>
    ),
  },
  {
    n: "03",
    t: "전문성",
    d: "업종별 전문 위원이 심사에 참여합니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    n: "04",
    t: "투명성",
    d: "심사 기준과 절차를 투명하게 공개합니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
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
      <SubVisual />
      <SubPageHeader
        label="Organization"
        title="인증조직"
        subtitle="팔라티노 인증을 운영하는 조직 구성과 원칙을 소개합니다."
      />

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow">조직도</div>
            <h2 className="sec-title">인증을 운영하는 조직 체계입니다</h2>
            <div className="org2">
              <div className="org2-top">
                <div className="org2-head">
                  <div className="org2-head-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M3 10l3 3 6-9 6 9 3-3v9H3v-9z" />
                    </svg>
                  </div>
                  <div className="org2-head-label">위원장</div>
                </div>
              </div>
              <div className="org2-depts-wrap">
                <div className="org2-depts">
                  {ORG_DEPTS.map((dept) => (
                    <div className="org2-dept" key={dept.name}>
                      <div className="org2-dept-head">
                        <div className="org2-dept-icon">{dept.icon}</div>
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
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow">조직별 역할</div>
            <h2 className="sec-title">각 조직이 맡는 일</h2>
            <div className="feature-row">
              {ROLES.map((role) => (
                <div className="feature-cell" key={role.title}>
                  <div className="t">{role.title}</div>
                  <div className="d">{role.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow">운영 원칙</div>
            <h2 className="sec-title">네 가지 원칙으로 운영합니다</h2>
            <div className="criteria-grid">
              {PRINCIPLES.map((p) => (
                <div className="criteria-card" key={p.n}>
                  <div className="n">{p.icon}</div>
                  <div className="t">{p.t}</div>
                  <div className="d">{p.d}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="wrap">
          <Reveal>
            <div className="sec-eyebrow">심사위원 소개</div>
            <h2 className="sec-title">팔라티노를 심사하는 사람들</h2>
            <div className="judge-grid">
              {JUDGES.map((judge) => (
                <div className="judge-card" key={judge.name}>
                  <div className="judge-avatar" />
                  <div className="name">{judge.name}</div>
                  <div className="org">{judge.org}</div>
                  <div className="field">{judge.field}</div>
                </div>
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
