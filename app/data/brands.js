export const YEARS = ["2027", "2028"];

// label = 분야(큰 분류), subs = 업종(선정 단위). 업종마다 한 곳만 선정된다 (2026-10-19 피드백)
export const CATEGORIES = [
  { label: "리빙·홈퍼니싱", subs: ["가구", "침구", "생활용품"] },
  { label: "뷰티·코스메틱", subs: ["스킨케어", "색조", "헤어"] },
  { label: "패션·잡화", subs: ["의류", "가방", "슈즈"] },
  { label: "주얼리·시계", subs: ["주얼리", "시계"] },
  { label: "F&B·외식", subs: ["레스토랑", "디저트·베이커리", "카페"] },
  { label: "헬스&웰니스", subs: ["피트니스", "스파", "뷰티케어샵"] },
  { label: "웨딩·이벤트", subs: ["웨딩홀", "웨딩플래닝", "스튜디오"] },
  { label: "인테리어·건축자재", subs: ["인테리어 시공", "마감재"] },
];

// 예시 데이터 — 실제 선정 결과가 나오면 교체한다.
// 상세 페이지가 있는 예시 브랜드 (업종별 한 곳)
const SAMPLE = {
  스킨케어: { name: "클레어 스킨", slug: "claire" },
  침구: { name: "세레노 슬립", slug: "sereno" },
};
// 공석 카드 예시 — 아직 대표가 없는 업종 (어느 업종이 공석인지는 실제 결과로 교체)
const VACANT_SUBS = ["슈즈", "시계", "카페", "마감재"];

// 업종마다 한 칸: 선정 브랜드 또는 공석(vacant)
export const ENTRIES = CATEGORIES.flatMap((cat) =>
  cat.subs.map((sub) => {
    const base = { year: "2027", industry: cat.label, sub, logo: null };
    if (VACANT_SUBS.includes(sub)) return { ...base, vacant: true, name: null, slug: null };
    const sample = SAMPLE[sub];
    return { ...base, vacant: false, name: sample?.name ?? "브랜드명 입력", slug: sample?.slug ?? null };
  })
);

// 선정 브랜드만 (캐러셀·상세 이전/다음)
export const BRANDS = ENTRIES.filter((e) => !e.vacant);

// 상세 페이지 주소. 브랜드 slug가 없으면 업종 순서로 만든 영문 주소(member-분야번호-업종번호)를 쓴다.
// (2026-10-21 한글 인코딩 주소 → 영문: HTML 내보내기로 만든 폴더 이름이 윈도우 서버에서도 안전하도록)
export function getBrandSlug(b) {
  if (b.slug) return b.slug;
  const c = CATEGORIES.findIndex((cat) => cat.label === b.industry);
  const s = CATEGORIES[c]?.subs.indexOf(b.sub) ?? -1;
  return `member-${c + 1}-${s + 1}`;
}
