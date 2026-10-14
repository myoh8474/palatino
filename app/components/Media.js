"use client";
// 교체 가능한 이미지·영상 자리.
// public/images/{src}.jpg (video면 {src}.mp4 먼저) 를 불러오고, .jpg가 없으면 {src}.png, 둘 다 없으면 회색 박스 + 라벨을 보여준다.
// .png는 용량이 커서 임시용 — npm run images:png 로 같은 이름의 .jpg로 바꿔 둔다.
// <Media src="main/01_hero" label="히어로 메인 비주얼" ratio="16:9" video />
// 파일을 같은 이름으로 덮어쓰기만 하면 코드 수정 없이 바뀐다.
import { useEffect, useRef, useState } from "react";

export default function Media({ src, imageData, label, ratio, video = false, className = "", style, alt = "", children }) {
  const imgRef = useRef(null);
  const videoRef = useRef(null);
  const [img, setImg] = useState("loading"); // loading | ok | missing
  const [vid, setVid] = useState(video ? "loading" : "missing");
  const [pngFor, setPngFor] = useState(null); // .jpg가 없어 .png로 다시 불러온 src
  const ext = pngFor === src ? "png" : "jpg";

  // .jpg를 못 불러오면 한 번만 .png로 다시 시도한다.
  function fail() {
    if (!imageData && ext === "jpg") setPngFor(src);
    else setImg("missing");
  }

  // 서버 렌더링 HTML의 이미지가 React 연결 전에 이미 로드/실패했을 수 있어 직접 확인한다.
  useEffect(() => {
    const el = imgRef.current;
    if (!el || !el.complete) return;
    if (el.naturalWidth > 0) setImg("ok");
    else el.src = el.getAttribute("src"); // 이미 실패했으면 다시 불러와 onError(→ .png 재시도)가 실행되게 한다
  }, [src, imageData, ext]);

  const loaded = img === "ok" || vid === "ok";
  const text = String(label ?? "").replace(/^\[이미지\]\s*/, "");
  const base = `/images/${src}`;
  const aspect = ratio && /^\d+:\d+$/.test(ratio) ? ratio.replace(":", " / ") : undefined;

  return (
    <div
      className={`media${loaded ? " is-loaded" : ""}${className ? ` ${className}` : ""}`}
      style={{ ...(aspect ? { aspectRatio: aspect } : null), ...style }}
    >
      {!loaded && (
        <span className="media-label">
          [이미지] {text}
          {ratio ? ` · ${ratio}` : ""}
        </span>
      )}
      <img
        ref={imgRef}
        src={imageData || `${base}.${ext}`}
        alt={alt}
        className={img === "ok" && vid !== "ok" ? "is-on" : ""}
        onLoad={() => setImg("ok")}
        onError={fail}
      />
      {video && vid !== "missing" && (
        <video
          ref={videoRef}
          className={vid === "ok" ? "is-on" : ""}
          src={`${base}.mp4`}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => setVid("ok")}
          onError={() => setVid("missing")}
        />
      )}
      {children}
    </div>
  );
}
