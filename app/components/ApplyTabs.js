"use client";
// 기업 심사 요청 — 2026-10-19 피드백으로 기업회원/팔라티노 클럽 탭을 없애고 기업 심사 요청 하나로 통일.
// 개인회원(클럽) 가입은 이 사이트에서 받지 않고 팔라티노 플랫폼으로 보낸다.
// 2026-10-21: 이탈을 줄이려 입력폼을 타이틀 바로 아래로 올리고(옆에 제출 자료·약속 요약), 절차는 폼 아래로.
// 폼은 표준 형태(라벨 위·입력칸 아래, 이메일 한 칸, 동의는 제출 버튼 바로 위).

import { useId, useState } from "react";
import Link from "next/link";
import { CERT_PROCESS } from "../data/process";
import Media from "./Media";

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

const initial = { company: "", name: "", phone: "", email: "", message: "" };

export default function ApplyTabs() {
  const id = useId();
  const [form, setForm] = useState(initial);
  const [agreed, setAgreed] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const update = key => e => setForm(f => ({ ...f, [key]: e.target.value }));
  const fid = key => `${id}-${key}`;

  return (
    <>
      {/* 타이틀 */}
      <div className="apply-head">
        <h2 className="apply-benefit-title">
          {CORP_BENEFIT.title.split("\n").map((line, i) => (
            <span key={i}>{line}{i === 0 && <br />}</span>
          ))}
        </h2>
        <p className="apply-benefit-lead">{CORP_BENEFIT.lead}</p>
      </div>

      {/* 입력폼(왼쪽) + 제출 자료·약속 요약(오른쪽) */}
      <div className="apply-main">
        {/* 접수 연결 전: 저장·알림 방식이 정해지지 않아 제출을 막아 둔다 (CLAUDE.md 서비스 기능 기준) */}
        <form className="apply-form" onSubmit={e => e.preventDefault()} aria-describedby={`${id}-status`}>
          <h3 className="apply-form-title">기업 심사 요청</h3>

          <div className="apply-fields">
            <div className="apply-field">
              <label htmlFor={fid("company")}>회사명 <span className="req">*</span></label>
              <input id={fid("company")} type="text" autoComplete="organization" placeholder="(주)팔라티노" value={form.company} onChange={update("company")} required />
            </div>
            <div className="apply-field">
              <label htmlFor={fid("name")}>담당자 이름 <span className="req">*</span></label>
              <input id={fid("name")} type="text" autoComplete="name" placeholder="홍길동" value={form.name} onChange={update("name")} required />
            </div>
            <div className="apply-field">
              <label htmlFor={fid("phone")}>연락처 <span className="req">*</span></label>
              <input id={fid("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="010-0000-0000" value={form.phone} onChange={update("phone")} required />
            </div>
            <div className="apply-field">
              <label htmlFor={fid("email")}>이메일 <span className="req">*</span></label>
              <input id={fid("email")} type="email" autoComplete="email" placeholder="name@company.com" value={form.email} onChange={update("email")} required />
            </div>
            <div className="apply-field is-wide">
              <label htmlFor={fid("message")}>내용 <span className="req">*</span></label>
              <textarea id={fid("message")} placeholder="브랜드명, 업종, 신청 배경 등 간단히 소개해 주세요." value={form.message} onChange={update("message")} required />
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
                    <td>이름, 연락처, 이메일, 회사명, 문의 내용</td>
                    <td>문의 접수 및 답변 제공</td>
                    <td>[확정 필요: 보유 기간]</td>
                  </tr>
                </tbody>
              </table>
              <p className="inq-privacy-note">위 개인정보 수집·이용에 동의하지 않으실 수 있으나, 거부 시 문의 접수가 불가합니다.</p>
            </div>
          )}

          <button type="submit" className="apply-submit" disabled>
            접수 준비 중
          </button>
          <p className="apply-submit-note" id={`${id}-status`}>온라인 접수는 준비 중입니다.</p>
        </form>

        <aside className="apply-side">
          <div className="apply-side-block">
            <p className="containerTitle">제출 자료</p>
            <h4>{PREP.title}</h4>
            <ul>
              {PREP.items.map(item => <li key={item}>{item}</li>)}
            </ul>
            <p className="apply-side-tail">이 세 가지{PREP.tail}</p>
          </div>
          <div className="apply-side-block">
            <p className="containerTitle">약속</p>
            <p>{PROMISE}</p>
          </div>
          <p className="apply-platform-note">
            개인회원(클럽) 가입은 팔라티노 플랫폼에서 받습니다. <Link href="/benefit/individual">팔라티노 플랫폼 안내 보기 →</Link>
          </p>
        </aside>
      </div>

      {/* 절차 — 폼 아래로 */}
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
    </>
  );
}
