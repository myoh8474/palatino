"use client";
// 푸터 상단 간단 상담 폼 (상담 항목 · 이름 · 연락처 · 개인정보 동의).
// 접수 연결 전: 저장·알림 방식과 개인정보 동의 문구가 확정되지 않아 제출 버튼을 막아 둔다.
// 기업 심사 요청 페이지(/apply)는 자체 신청 폼이 있어 보이지 않는다.
import { usePathname } from "next/navigation";
import { useId, useState } from "react";

// 선택지 초안 — 확정되면 이 배열만 바꾼다. 기업회원 전용 사이트라 클럽 가입 문의는 뺌 (2026-10-19 피드백)
const CATEGORIES = ["심사 자격 확인", "기타 문의"];

export default function FooterInquiry() {
  const pathname = usePathname();
  const id = useId();
  const [showPolicy, setShowPolicy] = useState(false);
  if (pathname === "/apply") return null;

  return (
    <div className="ftInquiry">
      <p className="ftInquiry-lead">
        우리 브랜드가 자격이 되는지,
        <br />
        먼저 확인해보세요.
      </p>

      <form className="ftInquiry-form" onSubmit={(e) => e.preventDefault()} aria-describedby={`${id}-status`}>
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
        <div className="ftInquiry-field">
          <label htmlFor={`${id}-name`}>이름 <em>*</em></label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required />
        </div>
        <div className="ftInquiry-field">
          <label htmlFor={`${id}-phone`}>연락처 <em>*</em></label>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" inputMode="tel" required />
        </div>
        <div className="ftInquiry-field">
          <span className="ftInquiry-spacer" aria-hidden="true">&nbsp;</span>
          <button type="submit" className="ftInquiry-submit" disabled>
            접수 준비 중
          </button>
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
        <p className="ftInquiry-status" id={`${id}-status`}>
          온라인 상담 접수는 준비 중입니다.
        </p>
      </form>
    </div>
  );
}
