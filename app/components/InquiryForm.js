"use client";

import { useState } from "react";
import { useFormSubmit } from "./useFormSubmit";

const initial = { category: "기업회원 문의", name: "", phone: "", email: "", message: "" };

export default function InquiryForm() {
  const [form, setForm] = useState(initial);
  const { status, error, submit, reset } = useFormSubmit("/api/inquiry");

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    submit(form);
  }

  if (status === "success") {
    return (
      <div className="inquiry-form" style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "var(--serif)", fontSize: "18px", lineHeight: 1.7 }}>
          문의가 정상적으로 접수되었습니다.
          <br />
          담당자가 확인 후 연락드리겠습니다.
        </p>
        <button
          type="button"
          className="inquiry-submit"
          style={{ marginTop: "24px" }}
          onClick={() => {
            setForm(initial);
            reset();
          }}
        >
          새 문의 작성하기
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-row">
        <div className="inquiry-field">
          <label>구분</label>
          <select value={form.category} onChange={update("category")}>
            <option>기업회원 문의</option>
            <option>개인회원 문의</option>
          </select>
        </div>
        <div className="inquiry-field">
          <label>이름 / 담당자명</label>
          <input
            type="text"
            placeholder="홍길동"
            value={form.name}
            onChange={update("name")}
            required
          />
        </div>
      </div>
      <div className="inquiry-row">
        <div className="inquiry-field">
          <label>연락처</label>
          <input
            type="text"
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={update("phone")}
            required
          />
        </div>
        <div className="inquiry-field">
          <label>이메일</label>
          <input
            type="email"
            placeholder="you@email.com"
            value={form.email}
            onChange={update("email")}
            required
          />
        </div>
      </div>
      <div className="inquiry-row" style={{ gridTemplateColumns: "1fr" }}>
        <div className="inquiry-field">
          <label>문의 내용</label>
          <textarea
            placeholder="업종, 브랜드명 등 간단한 소개를 남겨주세요"
            value={form.message}
            onChange={update("message")}
            required
          />
        </div>
      </div>
      {status === "error" && (
        <p style={{ color: "#D3AF77", fontSize: "13px", marginBottom: "14px" }}>{error}</p>
      )}
      <button className="inquiry-submit" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "전송 중…" : "문의 보내기"}
      </button>
    </form>
  );
}
