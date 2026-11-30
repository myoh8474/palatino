"use client";
// 기업 심사 요청 — 2026-10-19 피드백으로 기업회원/팔라티노 클럽 탭을 없애고 기업 심사 요청 하나로 통일.
// 개인회원(클럽) 가입은 이 사이트에서 받지 않고 팔라티노 플랫폼으로 보낸다.
// 순서(2026-10-26 사용자 지정): PC 타이틀 → 심사 절차 → 입력폼 → 제출 자료·약속, 휴대폰은 이탈을 줄이려 입력폼을 절차보다 위로(CSS order).
// 폼은 표준 형태(라벨 위·입력칸 아래, 이메일 한 칸, 동의는 제출 버튼 바로 위). 2026-10-26: 브랜드명·업종 칸 추가, 버튼 "신청하기",
// "온라인 접수는 준비 중입니다." 안내 삭제.
// 2026-11-20: 접수 연결 — 첨부 파일은 Supabase 비공개 저장소, 신청 내용은 applications 표에 저장되고 관리자(/admin)에서 본다.

import { useId, useState } from "react";
import Link from "next/link";
import { CERT_PROCESS } from "../data/process";
import { CATEGORIES } from "../data/brands";
import Media from "./Media";
import { submitApplication } from "@/lib/applications";

// 기업 심사 절차는 인증개요와 같은 데이터를 쓴다 (app/data/process.js)
const CORP_STEPS = CERT_PROCESS.map((s, i) => ({ n: `0${i + 1}`, ...s }));

const CORP_BENEFIT = {
  title: "지켜온 시간을,\n이제 이름으로 증명해보세요.",
  // 2026-10-26 기획 시안 문구(프로그래 → 프로그램, κ → K만 고침). \n은 줄바꿈, \n\n은 문단
  lead: "'팔라티노 멤버스' 선정 기업은 '대한민국 탑브랜드협회' 회원사 자격, 브랜드 홍보 지원,\n대표자 교류 프로그램 등 'K-브랜드' 네트워크의 핵심 혜택을 누립니다.\n\n또한, 공동 브랜드로 세계시장에 진출하게 됩니다.",
};

// 맨 아래 안내 — 항목별로 짧고 명확하게 (2026-10-26 사용자 요청: 꾸밈 문구 빼기). 내용은 2026-10-19 피드백 그대로
const NOTICE = [
  { label: "제출 서류", items: ["사업자등록증 사본", "기존 소개자료 1개"], note: "신청서 작성 시 함께 첨부해 주세요." },
  { label: "심사 안내", stack: true, items: ["심사 결과는 접수일로부터 5영업일 이내에 통보합니다.", "서류 보완이 필요한 경우, 보완 사항을 일괄 안내합니다.", "선정 기준에 미달한 경우, 개별 상담을 통해 미흡 항목을 안내합니다."] }, // 2026-10-26 전문기관 어투로 다듬음
];
// 이메일 도메인 선택지 — "직접입력"이면 도메인 칸이 열린다 (2026-10-26 사용자 요청)
const EMAIL_DOMAINS = ["naver.com", "gmail.com", "daum.net", "hanmail.net", "kakao.com", "nate.com"];
const CUSTOM = "직접입력";
const ETC = "기타";

// 업종: 기업멤버 소개와 같은 분류(app/data/brands.js)에서 선택, "기타"면 직접 입력 (2026-10-26 사용자 요청)
// 첨부 서류 — 신청하기를 누르면 비공개 저장소(application-files)에 올라간다. 관리자만 내려받을 수 있다.
const MAX_MB = 10;
const ATTACHMENTS = [
  { key: "bizLicense", label: "사업자등록증 사본", accept: ".pdf,.jpg,.jpeg,.png", hint: "PDF · JPG · PNG" },
  { key: "brochure", label: "기존 소개자료", accept: ".pdf,.ppt,.pptx,.jpg,.jpeg,.png", hint: "PDF · PPT · JPG · PNG" },
];

function FileField({ id, att, file, error, onPick, onClear }) {
  return (
    <div className="apply-field">
      <span className="apply-file-label" id={`${id}-label`}>{att.label} <span className="req">*</span></span>
      <div className="apply-file">
        <input
          id={id}
          className="apply-file-input"
          type="file"
          accept={att.accept}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-hint`}
          onChange={(ev) => onPick(ev.target.files?.[0] ?? null, ev.target)}
        />
        <label htmlFor={id} className="apply-file-btn">파일 선택</label>
        <span className={`apply-file-name${file ? " is-set" : ""}`}>{file ? file.name : "선택된 파일 없음"}</span>
        {file && (
          <button type="button" className="apply-file-clear" aria-label={`${att.label} 선택 취소`} onClick={onClear}>
            ×
          </button>
        )}
      </div>
      <p className={`apply-file-hint${error ? " is-error" : ""}`} id={`${id}-hint`}>
        {error || `${att.hint} · ${MAX_MB}MB 이하`}
      </p>
    </div>
  );
}

const initial = { company: "", brand: "", industry: "", industryEtc: "", name: "", dept: "", position: "", phone: "", emailId: "", emailDomain: EMAIL_DOMAINS[0], emailCustom: "", message: "" };

export default function ApplyTabs() {
  const id = useId();
  const [form, setForm] = useState(initial);
  const [agreed, setAgreed] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [files, setFiles] = useState({}); // { key: File }
  const [fileErrors, setFileErrors] = useState({});
  const [fileResetKey, setFileResetKey] = useState(0); // 취소하기 때 파일 입력을 비우기 위해 다시 그림
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [submitError, setSubmitError] = useState("");
  const [website, setWebsite] = useState(""); // 숨김 칸 — 사람은 비워 두고 자동 입력 프로그램만 채운다

  function resetAll() {
    setForm(initial);
    setAgreed(false);
    setPrivacyOpen(false);
    setFiles({});
    setFileErrors({});
    setFileResetKey((n) => n + 1);
    setSubmitError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const missingFile = ATTACHMENTS.find((att) => !files[att.key]);
    if (missingFile) {
      setFileErrors((m) => ({ ...m, [missingFile.key]: `${missingFile.label}을(를) 첨부해 주세요.` }));
      return;
    }
    const domain = form.emailDomain === CUSTOM ? form.emailCustom : form.emailDomain;
    setStatus("submitting");
    setSubmitError("");
    try {
      await submitApplication(
        "corporate",
        {
          company: form.company,
          brand: form.brand,
          industry: form.industry === ETC ? `${ETC}: ${form.industryEtc}` : form.industry,
          name: form.name,
          dept: form.dept,
          position: form.position,
          phone: form.phone,
          email: `${form.emailId}@${domain}`,
          message: form.message,
          website,
        },
        ATTACHMENTS.map((att) => ({ key: att.key, label: att.label, file: files[att.key] }))
      );
      resetAll();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setSubmitError(err.message);
    }
  }

  const pickFile = (key) => (file, input) => {
    if (file && file.size > MAX_MB * 1024 * 1024) {
      setFileErrors((m) => ({ ...m, [key]: `${MAX_MB}MB 이하 파일만 첨부할 수 있습니다.` }));
      input.value = "";
      setFiles((m) => ({ ...m, [key]: null }));
      return;
    }
    setFileErrors((m) => ({ ...m, [key]: "" }));
    setFiles((m) => ({ ...m, [key]: file }));
  };
  const clearFile = (key) => () => {
    setFiles((m) => ({ ...m, [key]: null }));
    setFileErrors((m) => ({ ...m, [key]: "" }));
    setFileResetKey((n) => n + 1);
  };

  const update = key => e => setForm(f => ({ ...f, [key]: e.target.value }));
  const fid = key => `${id}-${key}`;

  return (
    <div className="apply-flow">
      {/* 타이틀 */}
      <div className="apply-head">
        <h2 className="apply-benefit-title">
          {CORP_BENEFIT.title.split("\n").map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </h2>
        {CORP_BENEFIT.lead.split("\n\n").map((para, i) => (
          <p className="apply-benefit-lead" key={i}>
            {para.split("\n").map((line, j, arr) => (
              <span key={j}>{line}{j < arr.length - 1 && <br />}</span>
            ))}
          </p>
        ))}
      </div>

      {/* 순서: PC 절차 → 입력폼 → 제출 자료·약속 / 휴대폰 입력폼 → 절차 → 제출 자료·약속 (CSS order, 2026-10-26 사용자 지정) */}
      <div className="apply-block apply-steps-block">
        <div className="apply-steps-box">
          <Media
            className="apply-steps-bg"
            src="apply/03_process-corporate"
            label="기업 심사 절차 배경"
            ratio="16:5"
          />
          <div className="apply-steps-inner">
            <h2 className="apply-steps-title">기업 심사 절차</h2>
            <div className="apply-steps">
              {CORP_STEPS.map((s, i, arr) => (
                <div className="apply-step-wrap" key={s.n}>
                  <div className="apply-step">
                    <div className="apply-step-n">{s.n}</div>
                    <div className="apply-step-t">{s.t}</div>
                    <div className="apply-step-d">{s.d}</div>
                  </div>
                  {i < arr.length - 1 && <div className="apply-step-arrow">→</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {status === "success" ? (
        <div className="apply-form apply-done" role="status">
          <h3 className="apply-form-title">신청이 접수되었습니다</h3>
          <p>보내 주신 내용과 서류를 검토한 뒤, 입력하신 연락처로 안내드리겠습니다.</p>
          <button type="button" className="apply-cancel" onClick={() => setStatus("idle")}>새 신청서 작성하기</button>
        </div>
      ) : (
      <form className="apply-form" onSubmit={handleSubmit}>
        <h3 className="apply-form-title">기업 심사 요청</h3>
        <input className="hp-field" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} />

        <div className="apply-fields">
          <div className="apply-field">
            <label htmlFor={fid("company")}>회사명 <span className="req">*</span></label>
            <input id={fid("company")} type="text" autoComplete="organization" placeholder="(주)팔라티노" value={form.company} onChange={update("company")} required />
          </div>
          <div className="apply-field">
            <label htmlFor={fid("brand")}>브랜드명 <span className="req">*</span></label>
            <input id={fid("brand")} type="text" autoComplete="off" value={form.brand} onChange={update("brand")} required />
          </div>
          <div className="apply-field">
            <label htmlFor={fid("industry")}>업종 <span className="req">*</span></label>
            <div className="apply-combo">
              <div className="inq-select-wrap">
                <select id={fid("industry")} value={form.industry} onChange={update("industry")} required>
                  <option value="" disabled>업종 선택</option>
                  {CATEGORIES.map((cat) => (
                    <optgroup label={cat.label} key={cat.label}>
                      {cat.subs.map((sub) => <option value={`${cat.label} > ${sub}`} key={sub}>{sub}</option>)}
                    </optgroup>
                  ))}
                  <option value={ETC}>{ETC}</option>
                </select>
              </div>
              {form.industry === ETC && (
                <input type="text" aria-label="업종 직접 입력" placeholder="업종을 입력해 주세요" value={form.industryEtc} onChange={update("industryEtc")} required autoFocus />
              )}
            </div>
          </div>
          <div className="apply-field">
            <label htmlFor={fid("name")}>담당자 이름 <span className="req">*</span></label>
            <input id={fid("name")} type="text" autoComplete="name" placeholder="홍길동" value={form.name} onChange={update("name")} required />
          </div>
          {/* 담당자 부서·직책 (2026-10-26 사용자 요청, 선택 입력) */}
          <div className="apply-field">
            <label htmlFor={fid("dept")}>부서</label>
            <input id={fid("dept")} type="text" autoComplete="off" placeholder="예: 마케팅팀" value={form.dept} onChange={update("dept")} />
          </div>
          <div className="apply-field">
            <label htmlFor={fid("position")}>직책</label>
            <input id={fid("position")} type="text" autoComplete="organization-title" placeholder="예: 팀장" value={form.position} onChange={update("position")} />
          </div>
          <div className="apply-field">
            <label htmlFor={fid("phone")}>연락처 <span className="req">*</span></label>
            <input id={fid("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="010-0000-0000" value={form.phone} onChange={update("phone")} required />
          </div>
          <div className="apply-field">
            <label htmlFor={fid("email")}>이메일 <span className="req">*</span></label>
            <div className="apply-email">
              <input id={fid("email")} type="text" inputMode="email" autoComplete="username" placeholder="아이디" value={form.emailId} onChange={update("emailId")} required />
              <span className="apply-email-at" aria-hidden="true">@</span>
              {form.emailDomain === CUSTOM ? (
                <input type="text" inputMode="email" aria-label="이메일 도메인 직접 입력" placeholder="example.com" value={form.emailCustom} onChange={update("emailCustom")} required autoFocus />
              ) : null}
              <div className="inq-select-wrap">
                <select aria-label="이메일 도메인" value={form.emailDomain} onChange={update("emailDomain")}>
                  {EMAIL_DOMAINS.map((d) => <option value={d} key={d}>{d}</option>)}
                  <option value={CUSTOM}>{CUSTOM}</option>
                </select>
              </div>
            </div>
          </div>
          <div className="apply-field is-wide">
            <label htmlFor={fid("message")}>내용 <span className="req">*</span></label>
            <textarea id={fid("message")} placeholder="신청 배경 등 간단히 소개해 주세요." value={form.message} onChange={update("message")} required />
          </div>
          {/* 첨부 서류 (화면 구성만 — 업로드 연결 전) */}
          <div className="apply-files is-wide" key={fileResetKey}>
            {ATTACHMENTS.map((att) => (
              <FileField key={att.key} id={fid(att.key)} att={att} file={files[att.key]} error={fileErrors[att.key]} onPick={pickFile(att.key)} onClear={clearFile(att.key)} />
            ))}
          </div>
        </div>

        {/* 개인정보 동의 — 제출 버튼 바로 위 */}
        <div className="apply-agree">
          <label className="apply-agree-check">
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} required />
            개인정보 수집·이용에 동의합니다 <em>(필수)</em>
          </label>
          <button type="button" className="apply-agree-more" aria-expanded={privacyOpen} onClick={() => setPrivacyOpen(o => !o)}>
            {privacyOpen ? "닫기" : "자세히 보기"}
          </button>
        </div>
        {privacyOpen && (
          <div className="inq-privacy-detail">
            <table className="inq-privacy-table">
              <thead>
                <tr>
                  <th>수집 항목</th>
                  <th>수집 목적</th>
                  <th>보유 기간</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>회사명, 브랜드명, 업종, 담당자 이름·부서·직책, 연락처, 이메일, 신청 내용, 첨부 서류</td>
                  <td>기업 심사 신청 접수 및 결과 안내</td>
                  <td>{/* 보유 기간 미정 — 2026-11-30 화면의 [확정 필요] 표시 삭제(사용자 요청). 접수 운영 전 반드시 채울 것 */}</td>
                </tr>
              </tbody>
            </table>
            <p className="inq-privacy-note">위 개인정보 수집·이용에 동의하지 않으실 수 있으나, 거부 시 문의 접수가 불가합니다.</p>
          </div>
        )}

        {status === "error" && <p className="form-error" role="alert">{submitError}</p>}

        {/* 버튼 줄: 취소하기(입력 내용 비우기) · 신청하기 — 2026-10-26 사용자 요청으로 작게 */}
        <div className="apply-actions">
          <button type="button" className="apply-cancel" onClick={resetAll} disabled={status === "submitting"}>
            취소하기
          </button>
          <button type="submit" className="apply-submit" disabled={status === "submitting"}>
            {status === "submitting" ? "접수 중…" : "신청하기"}
          </button>
        </div>
      </form>
      )}

      <aside className="apply-side" aria-label="신청 안내">
        <dl className="apply-notice">
          {NOTICE.map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>
                <ul className={n.stack ? "is-stack" : undefined}>
                  {n.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
                {n.note && <p>{n.note}</p>}
              </dd>
            </div>
          ))}
        </dl>
        <p className="apply-platform-note">
          개인회원(클럽) 가입은 팔라티노 플랫폼에서 진행됩니다. <Link href="/benefit/individual">팔라티노 플랫폼 안내 보기 →</Link>
        </p>
      </aside>

    </div>
  );
}
