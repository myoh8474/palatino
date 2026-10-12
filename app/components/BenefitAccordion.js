"use client";
import { useState } from "react";

export default function BenefitAccordion({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="benefit-accordion">
      {items.map((b, i) => {
        const isOpen = open === i;
        return (
          <div className="benefit-accordion-item" key={b.num}>
            <button
              className={`benefit-accordion-header${isOpen ? " open" : ""}`}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="benefit-accordion-num">혜택 {b.num}</span>
              <span className="benefit-accordion-title">{b.title}</span>
              <span className="benefit-accordion-icon">{isOpen ? "−" : "+"}</span>
            </button>
            <div className={`benefit-accordion-body${isOpen ? " open" : ""}`}>
              <div className="benefit-accordion-inner">
                <div className="benefit-accordion-inner-pad">
                  <p className="benefit-accordion-desc">{b.desc}</p>
                  <div className="ph benefit-accordion-img">
                    <span>[이미지] {b.title} · 4:3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
