import SubVisual from "../../components/SubVisual";
import SubPageHeader from "../../components/SubPageHeader";

export const metadata = { title: "후원사 | 팔라티노 멤버스" };

const SPONSORS = ["국회 산업통상자원중소벤처기업위원회", "국회언론인연대회의", "강소일보"];

export default function SponsorsPage() {
  return (
    <>
      <SubVisual />
      <SubPageHeader label="Partners" title="후원사" subtitle="팔라티노를 지지하는 후원기관입니다." />
      <section>
        <div className="wrap">
          <div className="sponsor-list">
            {SPONSORS.map((name) => (
              <div className="sponsor-item" key={name}>
                <div className="ph" style={{ color: "var(--on-dark-muted)" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12h8M12 8v8" />
                  </svg>
                </div>
                <div className="name">{name}</div>
              </div>
            ))}
          </div>
          <div className="callout">
            후원은 행사·사업에 대한 지원이며, 개별 인증 기업의 품질을 보증하는 것은 아닙니다.
          </div>
        </div>
      </section>
    </>
  );
}
