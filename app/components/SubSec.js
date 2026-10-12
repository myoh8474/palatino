// 서브페이지 섹션 틀 — 왼쪽 작은 라벨, 오른쪽 큰 카피 + 설명 (2단 헤드) 아래에 내용이 온다.
// <SubSec id="origin" gray label="탄생배경" title="왜 팔라티노가 필요했는가" lead="…">내용</SubSec>
// center를 주면 헤드를 한 단으로 쌓아 가운데 정렬한다.
import Reveal from "./Reveal";

export default function SubSec({ id, gray = false, center = false, label, title, lead, more, children, className = "" }) {
  return (
    <section className={`subSec${gray ? " gray" : ""}${className ? ` ${className}` : ""}`} id={id}>
      <div className="innerWrap">
        {(label || title || lead) && (
          <Reveal className={`subHead${center ? " center" : ""}`}>
            <div>{label && <p className="containerTitle">{label}</p>}</div>
            <div>
              {title && <h2 className="bigCopy">{title}</h2>}
              {lead && <p className="lead">{lead}</p>}
              {more}
            </div>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
