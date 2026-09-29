"use client";

import { useEffect, useRef, useState } from "react";

// Generic scroll-into-view fade-up wrapper, reusing the same effect SubPageHeader uses.
export default function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal${visible ? " visible" : ""}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
