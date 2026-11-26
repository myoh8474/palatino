"use client";
// 푸터 상단 상담 폼 — 한 줄에 한 항목(왼쪽 라벨·오른쪽 밑줄 입력칸), 좁은 폭 (2026-10-26 사용자 요청). 기획 피드백 구성: 상담 항목 / 회사명·브랜드명·업종 / 담당자 이름·연락처·이메일 / 문의 내용 + 접수하기.
// 2026-11-20: 접수 연결 — applications 표(kind: inquiry)에 저장되고 관리자(/admin)에서 본다.
// 개인정보 동의 문구는 아직 [확정 필요] — 실제 오픈 전에 확정해야 한다.
// 기업 심사 요청 페이지(/apply)는 자체 신청 폼이 있어 보이지 않는다.
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { samePath } from "../config/nav";
import { submitApplication } from "@/lib/applications";

// 선택지 — 확정되면 이 배열만 바꾼다 (2026-10-26 기획 피드백)
const CATEGORIES = ["기업 심사 요청", "기타 문의"];

// 입력칸: [이름, 라벨, type, autoComplete]
const FIELDS = [
  ["company", "회사명", "text", "organization"],
  ["brand", "브랜드명", "text", "off"],
  ["industry", "업종", "text", "off"],
  ["name", "담당자 이름", "text", "name"],
  ["phone", "연락처", "tel", "tel"],
  ["email", "이메일", "email", "email"],
];

export default function FooterInquiry() {
  const pathname = usePathname();
  const id = useId();
  const [showPolicy, setShowPolicy] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [error, setError] = useState("");
  if (samePath(pathname, "/apply")) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = Object.fromEntries(new FormData(formEl));
    setStatus("submitting");
    setError("");
    try {
      await submitApplication("inquiry", data);
      formEl.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  return (
    <div className="ftInquiry">
      <p className="ftInquiry-lead">
        우리 브랜드가 팔라티노 멤버스
        <br />
        자격이 되는지,
        <br />
        심사 요청해 보세요.
      </p>

      {status === "success" ? (
        <div className="ftInquiry-form ftInquiry-done" role="status">
          <p>상담 접수가 완료되었습니다.<br />담당자가 확인 후 연락드리겠습니다.</p>
          <button type="button" className="ftInquiry-submit" onClick={() => setStatus("idle")}>새로 작성하기</button>
        </div>
      ) : (
      <form className="ftInquiry-form" onSubmit={handleSubmit}>
        <input className="hp-field" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="ftInquiry-field">
          <label htmlFor={`${id}-category`}>상담 항목 <em>*</em></label>
          <div className="inq-select-wrap">
            <select id={`${id}-category`} name="category" defaultValue="" required>
              <option value="" disabled>선택</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {FIELDS.map(([key, label, type, auto]) => (
          <div className="ftInquiry-field" key={key}>
            <label htmlFor={`${id}-${key}`}>{label} <em>*</em></label>
            <input id={`${id}-${key}`} name={key} type={type} autoComplete={auto} inputMode={type === "tel" ? "tel" : undefined} required />
          </div>
        ))}

        <div className="ftInquiry-field">
          <label htmlFor={`${id}-message`}>문의 내용</label>
          <textarea id={`${id}-message`} name="message" rows={2} />
        </div>

        <div className="ftInquiry-agree">
          <label>
            <input type="checkbox" name="agree" required />
            개인정보 수집 · 이용에 동의
          </label>
          <button type="button" className="ftInquiry-more" aria-expanded={showPolicy} onClick={() => setShowPolicy((v) => !v)}>
            자세히 보기
          </button>
        </div>
        {showPolicy && <p className="ftInquiry-policy">[확정 필요: 개인정보 수집·이용 동의 문구 (수집 항목 · 목적 · 보유 기간)]</p>}
        {status === "error" && <p className="form-error is-dark" role="alert">{error}</p>}
        <button type="submit" className="ftInquiry-submit" disabled={status === "submitting"}>
          {status === "submitting" ? "접수 중…" : "접수하기"}
        </button>
      </form>
      )}
    </div>
  );
}
