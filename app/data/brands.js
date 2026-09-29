export const YEARS = ["2027", "2028"];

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

export const BRANDS = [
  { year: "2027", industry: "뷰티·코스메틱", sub: "스킨케어", name: "클레어 스킨", logo: null, consecutive: 2, slug: "claire" },
  { year: "2027", industry: "리빙·홈퍼니싱", sub: "침구", name: "세레노 슬립", logo: null, consecutive: 3, slug: "sereno" },
  ...CATEGORIES.flatMap((cat) =>
    cat.subs.map((sub) => ({ year: "2027", industry: cat.label, sub, name: "브랜드명 입력", logo: null, consecutive: 1, slug: null }))
  ),
];

export function getBrandSlug(b) {
  return b.slug ?? `${encodeURIComponent(b.industry)}-${encodeURIComponent(b.sub)}`;
}
