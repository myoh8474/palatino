"use client";

import { useState } from "react";
import { useFormSubmit } from "./useFormSubmit";

const SELECT_DOMAINS = ["naver.com", "gmail.com", "kakao.com", "daum.net", "hanmail.net"];
const DOMAINS = [...SELECT_DOMAINS, "직접입력"];
const SECTORS = [
  "뷰티·코스메틱", "F&B·외식", "웨딩·이벤트", "주얼리·시계", "리빙·홈퍼니싱",
  "패션·라이프스타일", "헬스·웰니스", "교육·컨설팅", "금융·자산관리", "법률·전문직", "기타",
];
const initial = {
  company: "", sector: "뷰티·코스메틱",
  name: "", phone: "",
  emailLocal: "", emailDomain: "naver.com", emailCustom: "",
  message: "",
};

export default function InquiryForm() {
  const [form, setForm] = useState(initial);
  const [domainMode, setDomainMode] = useState("select");
  const { status, error, submit, reset } = useFormSubmit("/api/inquiry");

  function update(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleDomainChange(e) {
    const val = e.target.value;
    if (val === "직접입력") {
      setDomainMode("custom");
      setForm((f) => ({ ...f, emailDomain: "", emailCustom: "" }));
    } else {
      setDomainMode("select");
      setForm((f) => ({ ...f, emailDomain: val, emailCustom: "" }));
    }
  }

  function getEmail() {
    const domain = domainMode === "custom" ? form.emailCustom : form.emailDomain;
    return `${form.emailLocal}@${domain}`;
  }

  function handleSubmit(e) {
    e.preventDefault();
    submit({ ...form, email: getEmail() });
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
          onClick={() => { setForm(initial); setDomainMode("select"); reset(); }}
        >
          새 문의 작성하기
        </button>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      {/* 1행: 회사명 + 업종 */}
      <div className="inquiry-row">
        <div className="inquiry-field">
          <label>회사명</label>
          <input type="text" placeholder="(주)팔라티노" value={form.company} onChange={update("company")} required />
        </div>
        <div className="inquiry-field">
          <label>업종</label>
          <div className="inquiry-select-wrap">
            <select value={form.sector} onChange={update("sector")}>
              {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* 2행: 이름 + 연락처 */}
      <div className="inquiry-row">
        <div className="inquiry-field">
          <label>이름 / 담당자명</label>
          <input type="text" placeholder="홍길동" value={form.name} onChange={update("name")} required />
        </div>
        <div className="inquiry-field">
          <label>연락처</label>
          <input type="text" placeholder="010-0000-0000" value={form.phone} onChange={update("phone")} required />
        </div>
      </div>

      {/* 3행: 이메일 @ 도메인 */}
      <div className="inquiry-row inquiry-email-row">
        <div className="inquiry-field">
          <label>이메일</label>
          <input
            type="text"
            placeholder="이메일 앞자리"
            value={form.emailLocal}
            onChange={update("emailLocal")}
            required
          />
        </div>
        <div className="inquiry-email-at">@</div>
        <div className="inquiry-field">
          <label>&nbsp;</label>
          {domainMode === "select" ? (
            <div className="inquiry-select-wrap">
              <select value={form.emailDomain} onChange={handleDomainChange}>
                {DOMAINS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          ) : (
            <input
              type="text"
              placeholder="도메인 직접입력 (예: company.com)"
              value={form.emailCustom}
              onChange={update("emailCustom")}
              required
            />
          )}
        </div>
      </div>

      {/* 4행: 문의내용 */}
      <div className="inquiry-row inquiry-row-full">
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
        <p style={{ fontSize: "13px", marginBottom: "14px", color: "var(--text-muted)" }}>{error}</p>
      )}
      <button className="inquiry-submit" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "전송 중…" : "문의 보내기"}
      </button>
    </form>
  );
}
