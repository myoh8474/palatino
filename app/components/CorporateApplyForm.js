"use client";

import { useState } from "react";
import { useFormSubmit } from "./useFormSubmit";

const initial = { companyName: "", ceoName: "", industry: "", phone: "", introduction: "" };
const fieldStyle = { color: "var(--text)", borderColor: "var(--line)" };
const labelStyle = { color: "var(--text-muted)" };

export default function CorporateApplyForm() {
  const [form, setForm] = useState(initial);
  const { status, error, submit, reset } = useFormSubmit("/api/apply-corporate");

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    submit(form);
  }

  if (status === "success") {
    return (
      <div className="inquiry-form" style={{ marginLeft: 0, marginTop: "36px", textAlign: "center" }}>
        <p style={{ fontFamily: "var(--serif)", fontSize: "18px", lineHeight: 1.7 }}>
          기업회원 인증 신청서가 접수되었습니다.
          <br />
          서류 검토 후 순차적으로 안내드리겠습니다.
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
          새 신청서 작성하기
        </button>
      </div>
    );
  }

  return (
    <form
      className="inquiry-form"
      style={{ marginLeft: 0, marginTop: "36px" }}
      onSubmit={handleSubmit}
    >
      <div className="inquiry-row">
        <div className="inquiry-field">
          <label style={labelStyle}>회사명</label>
          <input
            style={fieldStyle}
            type="text"
            placeholder="주식회사 팔라티노"
            value={form.companyName}
            onChange={update("companyName")}
            required
          />
        </div>
        <div className="inquiry-field">
          <label style={labelStyle}>대표자명</label>
          <input
            style={fieldStyle}
            type="text"
            placeholder="홍길동"
            value={form.ceoName}
            onChange={update("ceoName")}
            required
          />
        </div>
      </div>
      <div className="inquiry-row">
        <div className="inquiry-field">
          <label style={labelStyle}>업종</label>
          <input
            style={fieldStyle}
            type="text"
            placeholder="예: 뷰티·코스메틱"
            value={form.industry}
            onChange={update("industry")}
            required
          />
        </div>
        <div className="inquiry-field">
          <label style={labelStyle}>연락처</label>
          <input
            style={fieldStyle}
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
          <label style={labelStyle}>브랜드 소개</label>
          <textarea
            style={fieldStyle}
            placeholder="브랜드 및 사업 현황을 간단히 소개해 주세요"
            value={form.introduction}
            onChange={update("introduction")}
            required
          />
        </div>
      </div>
      {status === "error" && (
        <p style={{ color: "#9C7A3C", fontSize: "13px", marginBottom: "14px" }}>{error}</p>
      )}
      <button className="inquiry-submit" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "제출 중…" : "신청서 제출"}
      </button>
    </form>
  );
}
