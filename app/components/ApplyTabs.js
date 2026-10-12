"use client";

import { useState } from "react";

const DOMAINS = ["naver.com", "gmail.com", "kakao.com", "daum.net", "hanmail.net", "직접입력"];

const CORP_STEPS = [
  { n: "01", t: "신청서 제출", d: "온라인 신청서 작성 및 기초 서류 제출" },
  { n: "02", t: "서류 검토", d: "제출 서류 및 기본 자격 요건 검토" },
  { n: "03", t: "현장 심사", d: "전문 심사위원 현장 방문 평가" },
  { n: "04", t: "선정 의결", d: "인증위원회 최종 심의 및 의결" },
  { n: "05", t: "선정서 발급", d: "팔라티노 멤버스 공식 선정서 발급" },
];

const CLUB_STEPS = [
  { n: "01", t: "신청서 제출", d: "개인 신청서 및 기본 정보 제출" },
  { n: "02", t: "자격 확인", d: "가입 자격 및 관심 업종 확인" },
  { n: "03", t: "가입 승인", d: "담당자 검토 후 가입 승인 안내" },
  { n: "04", t: "혜택 이용", d: "선정 기업 큐레이션 및 멤버스 혜택 제공" },
];

const CORP_BENEFIT = {
  title: "브랜드의 품격을\n공식적으로 증명합니다",
  lead: "팔라티노 멤버스 선정 기업은 탑브랜드협회 회원사 자격, 브랜드 홍보 지원, 대표자 교류 프로그램 등 K브랜드 네트워크의 핵심 혜택을 누립니다.",
};

const CLUB_BENEFIT = {
  title: "검증된 브랜드만을\n경험하는 특별한 자격",
  lead: "팔라티노 클럽 회원은 선정 기업 큐레이션, 전용 행사 참여, 업종별 프리미엄 브랜드 정보를 우선 제공받습니다.",
};

const initial = {
  type: "기업회원 문의",
  company: "",
  name: "",
  phone: "",
  emailLocal: "",
  emailDomain: "naver.com",
  emailCustom: "",
  message: "",
};

export default function ApplyTabs() {
  const [tab, setTab] = useState("corporate");
  const [form, setForm] = useState(initial);
  const [domainMode, setDomainMode] = useState("select");
  const [agreed, setAgreed] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = key => e => setForm(f => ({ ...f, [key]: e.target.value }));

  const onDomainChange = e => {
    const v = e.target.value;
    if (v === "직접입력") {
      setDomainMode("custom");
      setForm(f => ({ ...f, emailDomain: "", emailCustom: "" }));
    } else {
      setDomainMode("select");
      setForm(f => ({ ...f, emailDomain: v }));
    }
  };

  const steps = tab === "corporate" ? CORP_STEPS : CLUB_STEPS;
  const benefit = tab === "corporate" ? CORP_BENEFIT : CLUB_BENEFIT;

  if (submitted) return (
    <div style={{ textAlign: "center", padding: "80px 0" }}>
      <p style={{ fontFamily: "var(--serif)", fontSize: "20px", lineHeight: 1.7 }}>
        문의가 정상적으로 접수되었습니다.<br />담당자가 확인 후 연락드리겠습니다.
      </p>
      <button
        type="button"
        className="inq-submit"
        style={{ marginTop: "32px" }}
        onClick={() => { setForm(initial); setAgreed(false); setSubmitted(false); }}
      >
        새 문의 작성하기
      </button>
    </div>
  );

  return (
    <>
      {/* 탭 */}
      <div className="apply-tabs">
        <button
          className={`apply-tab${tab === "corporate" ? " active" : ""}`}
          onClick={() => setTab("corporate")}
        >
          기업회원
        </button>
        <button
          className={`apply-tab${tab === "individual" ? " active" : ""}`}
          onClick={() => setTab("individual")}
        >
          팔라티노 클럽
        </button>
      </div>

      {/* 혜택 타이틀 */}
      <div className="apply-block">
        <h2 className="apply-benefit-title">
          {benefit.title.split("\n").map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </h2>
        <p className="apply-benefit-lead">{benefit.lead}</p>
      </div>

      {/* 절차 */}
      <div className="apply-block">
        <div className="apply-steps-box">
          <div className="apply-steps-box-label">
            {tab === "corporate" ? "[이미지] 절차 배경 비주얼 · 16:5" : "[이미지] 절차 배경 비주얼 · 16:5"}
          </div>
          <div className="apply-steps-inner">
            <h2 className="apply-steps-title">
              {tab === "corporate" ? "기업 심사 절차" : "클럽 가입 절차"}
            </h2>
            <div className="apply-steps">
              {steps.map((s, i, arr) => (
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

      {/* 문의 폼 */}
      <div className="apply-block">
        <div className="sec-head">
          <h2 className="sec-title">
            {tab === "corporate" ? "기업 심사 문의" : "클럽 가입 문의"}
          </h2>
        </div>

        <div className="inq-wrap">
          {/* 개인정보 동의 */}
          <div className="inq-privacy">
            <button
              type="button"
              className="inq-privacy-toggle"
              onClick={() => setPrivacyOpen(o => !o)}
            >
              <span>개인정보 수집·이용 동의 안내</span>
              <span className="inq-privacy-arrow">{privacyOpen ? "▲" : "▼"}</span>
            </button>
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
                      <td>이름, 연락처, 이메일, 회사명, 문의 내용</td>
                      <td>문의 접수 및 답변 제공</td>
                      <td>처리 완료 후 1년</td>
                    </tr>
                  </tbody>
                </table>
                <p className="inq-privacy-note">위 개인정보 수집·이용에 동의하지 않으실 수 있으나, 거부 시 문의 접수가 불가합니다.</p>
              </div>
            )}
            <label className="inq-privacy-check">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
              위 개인정보 수집·이용에 동의합니다 <em>(필수)</em>
            </label>
          </div>

          {/* 폼 테이블 */}
          <form className="inq-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
            <div className="inq-table">

              {tab === "corporate" && (
                <div className="inq-row">
                  <div className="inq-label">회사명 <span className="req">*</span></div>
                  <div className="inq-field">
                    <input type="text" placeholder="(주)팔라티노" value={form.company} onChange={update("company")} required />
                  </div>
                </div>
              )}

              <div className="inq-row">
                <div className="inq-label">이름 <span className="req">*</span></div>
                <div className="inq-field">
                  <input type="text" placeholder="홍길동" value={form.name} onChange={update("name")} required />
                </div>
              </div>

              <div className="inq-row">
                <div className="inq-label">연락처 <span className="req">*</span></div>
                <div className="inq-field">
                  <input type="text" placeholder="010-0000-0000" value={form.phone} onChange={update("phone")} required />
                </div>
              </div>

              <div className="inq-row">
                <div className="inq-label">이메일 <span className="req">*</span></div>
                <div className="inq-field inq-email-row">
                  <input
                    type="text"
                    placeholder="이메일 앞자리"
                    value={form.emailLocal}
                    onChange={update("emailLocal")}
                    required
                  />
                  <span className="inq-at">@</span>
                  {domainMode === "select" ? (
                    <div className="inq-select-wrap">
                      <select value={form.emailDomain} onChange={onDomainChange}>
                        {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                  ) : (
                    <input
                      type="text"
                      placeholder="직접 입력 (예: company.com)"
                      value={form.emailCustom}
                      onChange={update("emailCustom")}
                      required
                    />
                  )}
                </div>
              </div>

              <div className="inq-row inq-row-message">
                <div className="inq-label">내용 <span className="req">*</span></div>
                <div className="inq-field">
                  <textarea
                    placeholder={tab === "corporate"
                      ? "브랜드명, 업종, 신청 배경 등 간단히 소개해 주세요."
                      : "관심 있는 브랜드 업종이나 궁금한 점을 남겨주세요."
                    }
                    value={form.message}
                    onChange={update("message")}
                    required
                  />
                </div>
              </div>

            </div>

            <div className="inq-submit-wrap">
              <button type="submit" className="inq-submit" disabled={!agreed}>
                {tab === "corporate" ? "심사 문의 보내기" : "가입 문의 보내기"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
