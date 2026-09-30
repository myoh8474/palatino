"use client";

import { useState } from "react";
import Link from "next/link";
import { useFormSubmit } from "./useFormSubmit";

const DOMAINS = ["naver.com", "gmail.com", "kakao.com", "daum.net", "hanmail.net", "직접입력"];
const SECTORS = [
  "리빙·홈퍼니싱", "뷰티·코스메틱", "패션·잡화", "주얼리·시계",
  "F&B·외식", "헬스&웰니스", "웨딩·이벤트", "인테리어·건축자재", "기타",
];

const CORP_STEPS = [
  { n: "01", t: "신청서 제출", d: "온라인 신청서 작성 및 기초 서류 제출" },
  { n: "02", t: "서류 검토", d: "제출 서류 및 기본 자격 요건 검토" },
  { n: "03", t: "현장 심사", d: "전문 심사위원 현장 방문 평가" },
  { n: "04", t: "인증 의결", d: "인증위원회 최종 심의 및 의결" },
  { n: "05", t: "인증서 발급", d: "팔라티노 멤버스 공식 인증서 발급" },
];
const IND_STEPS = [
  { n: "01", t: "신청서 제출", d: "개인 신청서 및 기본 정보 제출" },
  { n: "02", t: "자격 확인", d: "가입 자격 및 관심 업종 확인" },
  { n: "03", t: "가입 승인", d: "담당자 검토 후 가입 승인 안내" },
  { n: "04", t: "혜택 이용", d: "인증 기업 큐레이션 및 멤버스 혜택 제공" },
];

const PRIVACY_TEXT = `[수집하는 개인정보 항목]
필수: 회사명(기업), 이름, 연락처, 이메일, 업종, 문의 내용

[수집 및 이용 목적]
팔라티노 멤버스 신청 접수, 심사 절차 안내, 결과 통보

[보유 및 이용 기간]
신청 처리 완료 후 1년간 보관 후 파기. 단, 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관합니다.

[동의 거부 권리]
위 개인정보 수집·이용에 동의하지 않으실 수 있으나, 거부 시 신청 접수가 불가합니다.`;

const corpInitial = { company: "", sector: "리빙·홈퍼니싱", name: "", phone: "", emailLocal: "", emailDomain: "naver.com", emailCustom: "", message: "" };
const indInitial = { name: "", phone: "", emailLocal: "", emailDomain: "naver.com", emailCustom: "", sector: "리빙·홈퍼니싱", message: "" };

export default function ApplyTabs() {
  const [tab, setTab] = useState("corporate");
  const [agreed, setAgreed] = useState(false);

  return (
    <>
      {/* 와이드 탭 — wrap 안에서 전폭 표시 */}
      <div className="wrap">
        <div className="apply-tabs">
          <button className={`apply-tab${tab === "corporate" ? " active" : ""}`} onClick={() => { setTab("corporate"); setAgreed(false); }}>
            기업멤버스
          </button>
          <button className={`apply-tab${tab === "individual" ? " active" : ""}`} onClick={() => { setTab("individual"); setAgreed(false); }}>
            팔라티노 클럽
          </button>
        </div>
      </div>

      {/* 탭별 배너 */}
      <div className="wrap">
      <div className="apply-banner">
        <div className="apply-banner-img ph" />
        <div className="apply-banner-copy">
          {tab === "corporate" ? (
            <>
              <div className="apply-banner-eyebrow">기업멤버스</div>
              <div className="apply-banner-headline">브랜드의 품격을<br />공식적으로 증명합니다</div>
              <p className="apply-banner-sub">[확정 필요: 기업멤버스 핵심문구]</p>
            </>
          ) : (
            <>
              <div className="apply-banner-eyebrow">개인멤버스</div>
              <div className="apply-banner-headline">검증된 브랜드만을<br />경험하는 특별한 자격</div>
              <p className="apply-banner-sub">[확정 필요: 개인멤버스 핵심문구]</p>
            </>
          )}
        </div>
      </div>
      </div>

      <div className="apply-body wrap">

        {/* 신청 절차 */}
        <div className="apply-block">
          <h2 className="sec-title">{tab === "corporate" ? "기업멤버스 인증 절차" : "개인멤버스 가입 절차"}</h2>
          <div className="apply-steps">
            {(tab === "corporate" ? CORP_STEPS : IND_STEPS).map((s, i, arr) => (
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

        {/* 폼 타이틀 + 개인정보 동의 */}
        <div className="apply-block">
          <h2 className="sec-title">{tab === "corporate" ? "기업멤버스 신청문의" : "개인멤버스 신청문의"}</h2>
          <div className="sec-eyebrow" style={{ marginTop: "32px" }}>개인정보 수집·이용 동의</div>
          <div className="privacy-box">
            <pre className="privacy-content">{PRIVACY_TEXT}</pre>
            <label className="privacy-check">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
              <span>위 개인정보 수집·이용에 동의합니다 <em>(필수)</em></span>
            </label>
          </div>
        </div>

        {/* 폼 */}
        <div className="apply-block">
          {tab === "corporate"
            ? <CorpForm agreed={agreed} />
            : <IndForm agreed={agreed} />
          }
        </div>

      </div>
    </>
  );
}

function EmailFields({ form, update, domainMode, onDomainChange }) {
  return (
    <div className="inquiry-row inquiry-email-row">
      <div className="inquiry-field">
        <label>이메일</label>
        <input type="text" placeholder="이메일 앞자리" value={form.emailLocal} onChange={update("emailLocal")} required />
      </div>
      <div className="inquiry-email-at">@</div>
      <div className="inquiry-field">
        <label>&nbsp;</label>
        {domainMode === "select" ? (
          <div className="inquiry-select-wrap">
            <select value={form.emailDomain} onChange={onDomainChange}>
              {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        ) : (
          <input type="text" placeholder="직접 입력 (예: company.com)" value={form.emailCustom} onChange={update("emailCustom")} required />
        )}
      </div>
    </div>
  );
}

function CorpForm({ agreed }) {
  const [form, setForm] = useState(corpInitial);
  const [domainMode, setDomainMode] = useState("select");
  const { status, error, submit, reset } = useFormSubmit("/api/inquiry");

  const update = key => e => setForm(f => ({ ...f, [key]: e.target.value }));
  const onDomainChange = e => {
    const v = e.target.value;
    if (v === "직접입력") { setDomainMode("custom"); setForm(f => ({ ...f, emailDomain: "", emailCustom: "" })); }
    else { setDomainMode("select"); setForm(f => ({ ...f, emailDomain: v })); }
  };

  if (status === "success") return (
    <div className="inquiry-form" style={{ textAlign: "center" }}>
      <p style={{ fontFamily: "var(--serif)", fontSize: "18px", lineHeight: 1.7 }}>문의가 정상적으로 접수되었습니다.<br />담당자가 확인 후 연락드리겠습니다.</p>
      <button type="button" className="inquiry-submit" style={{ marginTop: "24px" }} onClick={() => { setForm(corpInitial); setDomainMode("select"); reset(); }}>새 문의 작성하기</button>
    </div>
  );

  return (
    <form className="inquiry-form" onSubmit={e => { e.preventDefault(); submit({ ...form, email: `${form.emailLocal}@${domainMode === "custom" ? form.emailCustom : form.emailDomain}` }); }}>
      <div className="inquiry-row">
        <div className="inquiry-field"><label>회사명</label><input type="text" placeholder="(주)팔라티노" value={form.company} onChange={update("company")} required /></div>
        <div className="inquiry-field"><label>업종</label><div className="inquiry-select-wrap"><select value={form.sector} onChange={update("sector")}>{SECTORS.map(s => <option key={s} value={s}>{s}</option>)}</select></div></div>
      </div>
      <div className="inquiry-row">
        <div className="inquiry-field"><label>담당자명</label><input type="text" placeholder="홍길동" value={form.name} onChange={update("name")} required /></div>
        <div className="inquiry-field"><label>연락처</label><input type="text" placeholder="010-0000-0000" value={form.phone} onChange={update("phone")} required /></div>
      </div>
      <EmailFields form={form} update={update} domainMode={domainMode} onDomainChange={onDomainChange} />
      <div className="inquiry-row inquiry-row-full">
        <div className="inquiry-field"><label>문의 내용</label><textarea placeholder="브랜드명, 업종, 신청 배경 등 간단히 소개해 주세요" value={form.message} onChange={update("message")} required /></div>
      </div>
      {status === "error" && <p style={{ fontSize: "13px", marginBottom: "14px", color: "var(--text-muted)" }}>{error}</p>}
      <div className="form-actions">
        <Link href="/" className="form-cancel">취소하기</Link>
        <button className="inquiry-submit" type="submit" disabled={!agreed || status === "submitting"}>
          {status === "submitting" ? "전송 중…" : "신청 문의 보내기"}
        </button>
      </div>
      {!agreed && <p className="apply-agree-warn">개인정보 수집·이용에 동의 후 신청 가능합니다.</p>}
    </form>
  );
}

function IndForm({ agreed }) {
  const [form, setForm] = useState(indInitial);
  const [domainMode, setDomainMode] = useState("select");
  const { status, error, submit, reset } = useFormSubmit("/api/inquiry");

  const update = key => e => setForm(f => ({ ...f, [key]: e.target.value }));
  const onDomainChange = e => {
    const v = e.target.value;
    if (v === "직접입력") { setDomainMode("custom"); setForm(f => ({ ...f, emailDomain: "", emailCustom: "" })); }
    else { setDomainMode("select"); setForm(f => ({ ...f, emailDomain: v })); }
  };

  if (status === "success") return (
    <div className="inquiry-form" style={{ textAlign: "center" }}>
      <p style={{ fontFamily: "var(--serif)", fontSize: "18px", lineHeight: 1.7 }}>문의가 정상적으로 접수되었습니다.<br />담당자가 확인 후 연락드리겠습니다.</p>
      <button type="button" className="inquiry-submit" style={{ marginTop: "24px" }} onClick={() => { setForm(indInitial); setDomainMode("select"); reset(); }}>새 문의 작성하기</button>
    </div>
  );

  return (
    <form className="inquiry-form" onSubmit={e => { e.preventDefault(); submit({ ...form, email: `${form.emailLocal}@${domainMode === "custom" ? form.emailCustom : form.emailDomain}` }); }}>
      <div className="inquiry-row">
        <div className="inquiry-field"><label>이름</label><input type="text" placeholder="홍길동" value={form.name} onChange={update("name")} required /></div>
        <div className="inquiry-field"><label>연락처</label><input type="text" placeholder="010-0000-0000" value={form.phone} onChange={update("phone")} required /></div>
      </div>
      <EmailFields form={form} update={update} domainMode={domainMode} onDomainChange={onDomainChange} />
      <div className="inquiry-row">
        <div className="inquiry-field"><label>관심 업종</label><div className="inquiry-select-wrap"><select value={form.sector} onChange={update("sector")}>{SECTORS.map(s => <option key={s} value={s}>{s}</option>)}</select></div></div>
      </div>
      <div className="inquiry-row inquiry-row-full">
        <div className="inquiry-field"><label>문의 내용</label><textarea placeholder="관심 있는 브랜드 업종이나 궁금한 점을 남겨주세요" value={form.message} onChange={update("message")} required /></div>
      </div>
      {status === "error" && <p style={{ fontSize: "13px", marginBottom: "14px", color: "var(--text-muted)" }}>{error}</p>}
      <div className="form-actions">
        <Link href="/" className="form-cancel">취소하기</Link>
        <button className="inquiry-submit" type="submit" disabled={!agreed || status === "submitting"}>
          {status === "submitting" ? "전송 중…" : "신청 문의 보내기"}
        </button>
      </div>
      {!agreed && <p className="apply-agree-warn">개인정보 수집·이용에 동의 후 신청 가능합니다.</p>}
    </form>
  );
}
