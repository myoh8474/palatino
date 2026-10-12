import Link from "next/link";
import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";
import Reveal from "../../components/Reveal";
import Media from "../../components/Media";

export const metadata = { title: "클럽 혜택 | 팔라티노 멤버스" };

const BENEFITS = [
  {
    num: "01",
    title: "선택 비용 절감",
    desc: "무엇을 살지 조사하는 시간을 줄입니다. 팔라티노 인증을 통과한 브랜드만 큐레이션되어 제공되므로, 소비자는 긴 탐색 과정 없이 신뢰할 수 있는 선택지를 바로 만납니다.",
  },
  {
    num: "02",
    title: "실패 위험 감소",
    desc: "일정 기준을 통과한 브랜드만 제시합니다. 엄격한 심사를 거친 기업만이 팔라티노 멤버스가 되므로, 개인멤버는 검증된 품질과 서비스를 경험할 수 있습니다.",
  },
  {
    num: "03",
    title: "회원 전용 경험",
    desc: "혜택, 초청, 신제품, 프라이빗 행사. 팔라티노 개인멤버에게만 제공되는 전용 혜택과 이벤트에 참여할 수 있습니다. 검증된 브랜드와의 독점적인 접점이 열립니다.",
  },
];

export default function BenefitIndividualPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader
        label="Benefits"
        title={<>팔라티노가 검증한 브랜드만<br />경험하는 자격입니다.</>}
        hideBanner
      />

      <section style={{ padding: 0 }}>
        <div className="wrap">
          <div className="benefit-list">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.num}>
                <div className={`benefit-item${i % 2 === 1 ? " rev" : ""}`}>
                  <div className="benefit-img">
                    <Media className="ph" src={`benefit/club/${String(i + 1).padStart(2, "0")}`} label={`혜택 ${b.num} 이미지`} ratio="4:3" />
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
              지금 바로 신청하여 팔라티노 개인멤버가 되세요.
            </p>
            <Link className="btn btn-primary" style={{ marginTop: "28px" }} href="/apply">
              클럽 가입하기
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
