"use client";
// 섹션 스택 — 안의 각 <section>이 화면에 고정(sticky)되고, 다음 섹션이 아래에서 올라오며 덮는다.
// 스크롤에 따라 섹션마다 두 값을 넣어 준다 (스타일은 globals.css에서 사용):
//   --p   : 섹션이 올라온 정도 (0 = 화면 아래, 1 = 화면을 꽉 채움) → 큰 단어 이동
//   --dim : 다음 섹션에 덮인 정도 → 이전 섹션이 어두워짐
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./config";
import { getLenis } from "./SmoothScroll";

export default function StickyStack({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const secs = Array.from(el.children);
    if (prefersReducedMotion()) {
      secs.forEach((sec) => {
        sec.style.setProperty("--p", "1");
        sec.classList.add("is_active");
      });
      return;
    }

    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      secs.forEach((sec, i) => {
        const p = Math.min(1, Math.max(0, 1 - sec.getBoundingClientRect().top / vh));
        sec.style.setProperty("--p", p.toFixed(3));
        if (p > 0.6) sec.classList.add("is_active");
        const next = secs[i + 1];
        if (next) {
          const cover = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / vh));
          sec.style.setProperty("--dim", (cover * 0.5).toFixed(3));
        }
      });
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="stickyStack" ref={ref}>
      {children}
    </div>
  );
}

// 스택 안의 섹션(id)으로 부드럽게 이동하는 버튼
export function StackJump({ to, children }) {
  function go() {
    const target = document.getElementById(to);
    if (!target) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <button type="button" onClick={go}>
      {children}
    </button>
  );
}
