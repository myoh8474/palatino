"use client";

import { useState } from "react";
import { useFormSubmit } from "./useFormSubmit";

const initial = { name: "", email: "", phone: "", interest: "" };

export default function IndividualJoinForm() {
  const [form, setForm] = useState(initial);
  const { status, error, submit, reset } = useFormSubmit("/api/apply-individual");

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    submit(form);
  }

  if (status === "success") {
    return (
      <div className="inquiry-form" style={{ margin: 0, textAlign: "center" }}>
        <p style={{ fontFamily: "var(--serif)", fontSize: "18px", lineHeight: 1.7 }}>
          개인회원 가입 신청이 접수되었습니다.
          <br />
          안내 연락을 곧 드리겠습니다.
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
          다시 작성하기
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry-form" style={{ margin: 0 }} onSubmit={handleSubmit}>
      <div className="inquiry-row">
        <div className="inquiry-field">
          <label>이름</label>
          <input
            type="text"
            placeholder="홍길동"
            value={form.name}
            onChange={update("name")}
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
          <label>연락처</label>
          <input
            type="text"
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={update("phone")}
            required
          />
        </div>
      </div>
      <div className="inquiry-row" style={{ gridTemplateColumns: "1fr" }}>
        <div className="inquiry-field">
          <label>관심 업종</label>
          <input
            type="text"
            placeholder="예: 뷰티·코스메틱, F&B"
            value={form.interest}
            onChange={update("interest")}
            required
          />
        </div>
      </div>
      {status === "error" && (
        <p style={{ color: "#D3AF77", fontSize: "13px", marginBottom: "14px" }}>{error}</p>
      )}
      <button className="inquiry-submit" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "제출 중…" : "개인회원 신청하기"}
      </button>
    </form>
  );
}
