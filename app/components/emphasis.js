// 강조 표기 — 문구 안의 {중괄호} 부분을 강조 글자(.em, 포인트 골드)로 바꾼다. (2026-10-26 기획 피드백의 빨간 글자)
// 예: "대한민국을 대표하는 {K-브랜드}를 의미합니다."
// 글자 단위로 나누는 컴포넌트(EmblemReveal·ScrollRevealCopy)은 splitEmphasis로 조각을 받아 글자마다 클래스를 붙인다.

export function splitEmphasis(text) {
  return String(text)
    .split(/(\{[^}]*\})/)
    .filter(Boolean)
    .map((part) => (part.startsWith("{") && part.endsWith("}") ? { text: part.slice(1, -1), em: true } : { text: part, em: false }));
}

// 강조 표시를 뺀 순수 문장 (화면 읽기용·제목 속성 등)
export function plainText(text) {
  return String(text).replace(/[{}]/g, "");
}

export function Emph({ text }) {
  return splitEmphasis(text).map((p, i) => (p.em ? <em className="em" key={i}>{p.text}</em> : <span key={i}>{p.text}</span>));
}
