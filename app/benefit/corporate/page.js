import Link from "next/link";
import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";

export const metadata = { title: "기업멤버 혜택 | 팔라티노 멤버스" };

const BENEFITS = [
  {
    num: "01",
    title: "인증 및 지위 부여",
    desc: "팔라티노의 기준으로 선정된 업종별 대표 브랜드로서의 공식 지위를 획득합니다. 누구나 가입하는 조직이 아니라, 심사를 통과한 기업만이 얻을 수 있는 자리입니다. 이 선정 지위 자체가 시장에서 신뢰의 근거가 됩니다.",
  },
  {
    num: "02",
    title: "협회 회원 자격",
    desc: "탑브랜드협회 정회원 자격이 자동으로 부여됩니다. 동종 업계 우수 기업과의 공식 네트워크에 합류하여 사업 기회를 확장하고, 협회의 공신력을 함께 활용할 수 있습니다.",
  },
  {
    num: "03",
    title: "인증 표식",
    desc: "팔라티노 공식 인증 표식을 제품, 매장, 디지털 채널 등 모든 커뮤니케이션에 활용할 수 있습니다. 소비자가 직관적으로 신뢰를 판단할 수 있는 공통 기준이 됩니다.",
  },
  {
    num: "04",
    title: "비즈니스 네트워크",
    desc: "업종을 초월한 프리미엄 기업 간 연결망에 참여합니다. 파트너십, 협력, 공동 마케팅 기회가 열리며, 수준이 맞는 대표자 커뮤니티를 통해 경영 인사이트를 나눕니다.",
  },
  {
    num: "05",
    title: "개인멤버 대상 노출",
    desc: "팔라티노 개인멤버에게 큐레이션되어 노출됩니다. 검증된 소비자층에게 직접 발견될 수 있는 구조이며, 광고 없이도 프리미엄 고객과 자연스럽게 연결됩니다.",
  },
];

export default function BenefitCorporatePage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Benefits"
        title={<>팔라티노 선정이 브랜드를<br />사업 기회로 만듭니다.</>}
        hideBanner
      />

      <section style={{ padding: 0 }}>
        <div className="wrap">
          <div className="benefit-list">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.num}>
                <div className={`benefit-item${i % 2 === 1 ? " rev" : ""}`}>
                  <div className="benefit-img">
                    <Media className="ph" src={`benefit/corporate/${String(i + 1).padStart(2, "0")}`} label={`혜택 ${b.num} 이미지`} ratio="4:3" />
                  </div>
                  <div className="benefit-body">
                    <div className="benefit-num">혜택 {b.num}</div>
                    <div className="benefit-name">{b.title}</div>
                    <p className="benefit-desc">{b.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ textAlign: "center" }}>
        <Reveal>
          <div className="wrap">
            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.8 }}>
              지금 바로 신청하여 팔라티노 기업멤버가 되세요.
            </p>
            <Link className="btn btn-primary" style={{ marginTop: "28px" }} href="/apply">
              기업 심사 요청
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
