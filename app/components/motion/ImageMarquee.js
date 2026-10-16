// 흐르는 사진 띠 — 사진들이 한 줄로 이어져 옆으로 끊김 없이 계속 흘러간다 (CSS 애니메이션, 같은 목록을 두 번 이어 붙임).
// 마우스를 올리면 잠시 멈춘다. 동작 줄이기 설정이면 멈춘 상태로 보인다 (globals.css).
// <ImageMarquee items={[{ src: "partners/…", label: "…" }]} />
import Media from "../Media";

export default function ImageMarquee({ items }) {
  const loop = [...items, ...items];
  return (
    <div className="imageMarquee" aria-hidden="true">
      <div className="imageMarquee-track" style={{ "--count": items.length }}>
        {loop.map((item, i) => (
          <div className="imageMarquee-item" key={i}>
            <Media src={item.src} label={item.label} ratio="4:3" />
          </div>
        ))}
      </div>
    </div>
  );
}
