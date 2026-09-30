"use client";

import { useEffect, useState } from "react";

export default function GridOverlay() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "g" || e.key === "G") setOn((v) => !v);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!on) return null;

  return (
    <div style={{
      position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999,
    }}>
      {/* wrap 경계 */}
      <div style={{
        position: "absolute", inset: 0,
        maxWidth: "var(--max)", margin: "0 auto",
        borderLeft: "1px solid rgba(255,0,100,.25)",
        borderRight: "1px solid rgba(255,0,100,.25)",
      }} />
      {/* 패딩 경계 */}
      <div style={{
        position: "absolute", inset: 0,
        maxWidth: "var(--max)", margin: "0 auto",
        padding: "0 var(--wrap-px)",
        display: "flex",
      }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: "var(--wrap-px)", width: "1px", background: "rgba(255,0,100,.4)" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, right: "var(--wrap-px)", width: "1px", background: "rgba(255,0,100,.4)" }} />
        {/* 12컬럼 */}
        <div style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gap: "24px",
          padding: "0 var(--wrap-px)",
          position: "absolute",
          inset: 0,
          margin: "0 auto",
          maxWidth: "var(--max)",
        }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={{ background: "rgba(255,0,100,.06)", height: "100%" }} />
          ))}
        </div>
      </div>
      {/* 토글 표시 */}
      <div style={{
        position: "fixed", bottom: "80px", right: "24px",
        background: "rgba(0,0,0,.75)", color: "#fff",
        fontSize: "11px", padding: "4px 10px", letterSpacing: ".05em",
      }}>
        GRID ON · G키로 끄기
      </div>
    </div>
  );
}
