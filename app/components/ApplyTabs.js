"use client";
// 기업 심사 요청 — 2026-10-19 피드백으로 기업회원/팔라티노 클럽 탭을 없애고 기업 심사 요청 하나로 통일.
// 개인회원(클럽) 가입은 이 사이트에서 받지 않고 팔라티노 플랫폼으로 보낸다.

import { useState } from "react";
import Link from "next/link";
import { CERT_PROCESS } from "../data/process";
import Media from "./Media";

const DOMAINS = ["naver.com", "gmail.com", "kakao.com", "daum.net", "hanmail.net", "직접입력"];

// 기업 심사 절차는 인증개요와 같은 데이터를 쓴다 (app/data/process.js)
const CORP_STEPS = CERT_PROCESS.map((s, i) => ({ n: `0${i + 1}`, ...s }));

const CORP_BENEFIT = {
  title: "지켜온 시간을,\n이제 이름으로 증명해보세요.",
  lead: "팔라티노 멤버스 선정 기업은 탑브랜드협회 회원사 자격, 브랜드 홍보 지원, 대표자 교류 프로그램 등 K브랜드 네트워크의 핵심 혜택을 누립니다.",
};

// 제출 자료·약속 — 2026-10-19 피드백 문구. 심사가 엄격할수록 커지는 "복잡하겠다"는 망설임을 줄인다.
const PREP = {
  title: "준비할 것은 많지 않습니다. 이미 지켜오셨으니까요.",
  items: ["2쪽 신청서", "사업자등록증 사본", "기존 소개자료 1개"],
  tail: "면 충분합니다.",
};
const PROMISE =
  "새 보고서는 필요 없습니다. 보완 요청은 한 번으로 모아 드립니다. 접수 후 5영업일 안에 결과를 알려드리며, 선정되지 않으면 어느 단계가 부족했는지 알려드립니다.";

const initial = {
  type: "기업 심사 요청",
  company: "",
  name: "",
  phone: "",
  emailLocal: "",
  emailDomain: "naver.com",
  emailCustom: "",
  message: "",
};

export default function ApplyTabs() {
  const [form, setForm] = useState(initial);
  const [domainMode, setDomainMode] = useState("select");
  const [agreed, setAgreed] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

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

  return (
    <>
      {/* 혜택 타이틀 */}
      <div className="apply-block apply-block-first">
        <h2 className="apply-benefit-title">
          {CORP_BENEFIT.title.split("\n").map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </h2>
        <p className="apply-benefit-lead">{CORP_BENEFIT.lead}</p>
        <p className="apply-platform-note">
          개인회원(클럽) 가입은 팔라티노 플랫폼에서 받습니다. <Link href="/benefit/individual">팔라티노 플랫폼 안내 보기 →</Link>
        </p>
      </div>

      {/* 절차 */}
      <div className="apply-block">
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

      {/* 제출 자료 */}
      <div className="apply-block">
        <div className="apply-prep">
          <p className="containerTitle">제출 자료</p>
          <h3 className="apply-prep-title">{PREP.title}</h3>
          <p className="apply-prep-tail">
            {PREP.items.map((item, i) => (
              <span key={item}>{i > 0 && ", "}<strong>{item}</strong></span>
            ))}
            {PREP.tail}
          </p>
        </div>
      </div>

      {/* 요청 폼 */}
      <div className="apply-block">
        <div className="sec-head">
          <h2 className="sec-title">기업 심사 요청</h2>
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
                      <td>[확정 필요: 보유 기간]</td>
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
          {/* 접수 연결 전: 저장·알림 방식이 정해지지 않아 제출을 막아 둔다 (CLAUDE.md 서비스 기능 기준) */}
          <form className="inq-form" onSubmit={e => e.preventDefault()}>
            <div className="inq-table">

              <div className="inq-row">
                <div className="inq-label">회사명 <span className="req">*</span></div>
                <div className="inq-field">
                  <input type="text" placeholder="(주)팔라티노" value={form.company} onChange={update("company")} required />
                </div>
              </div>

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
                    placeholder="브랜드명, 업종, 신청 배경 등 간단히 소개해 주세요."
                    value={form.message}
                    onChange={update("message")}
                    required
                  />
                </div>
              </div>

            </div>

            {/* 약속 — 신청 버튼 바로 위 (2026-10-19 피드백) */}
            <p className="apply-promise">{PROMISE}</p>

            <div className="inq-submit-wrap">
              <button type="submit" className="inq-submit" disabled>
                접수 준비 중
              </button>
              <p className="inq-submit-note">온라인 접수는 준비 중입니다.</p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
