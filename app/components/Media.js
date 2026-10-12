"use client";
// 교체 가능한 이미지·영상 자리.
// public/images/{src}.jpg (video면 {src}.mp4 먼저) 를 불러오고, 파일이 없으면 회색 박스 + 라벨을 보여준다.
// <Media src="main/01_hero" label="히어로 메인 비주얼" ratio="16:9" video />
// 파일을 같은 이름으로 덮어쓰기만 하면 코드 수정 없이 바뀐다.
import { useEffect, useRef, useState } from "react";

export default function Media({ src, label, ratio, video = false, className = "", style, alt = "", children }) {
  const imgRef = useRef(null);
  const videoRef = useRef(null);
  const [img, setImg] = useState("loading"); // loading | ok | missing
  const [vid, setVid] = useState(video ? "loading" : "missing");

  // 서버 렌더링 HTML의 이미지가 React 연결 전에 이미 로드/실패했을 수 있어 직접 확인한다.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete) setImg(el.naturalWidth > 0 ? "ok" : "missing");
  }, [src]);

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
        src={`${base}.jpg`}
        alt={alt}
        className={img === "ok" && vid !== "ok" ? "is-on" : ""}
        onLoad={() => setImg("ok")}
        onError={() => setImg("missing")}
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
