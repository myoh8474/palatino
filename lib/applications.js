"use client";

import { apiRequest } from "./api";

// 개인정보 수집·이용 동의 문구의 판(版). 문구를 바꾸면 이 값도 바꾼다 → 신청서마다 어떤 문구에 동의했는지 남는다.
// [확정 필요: 개인정보 수집·이용 동의 문구와 보유 기간] — 확정 전이라 "draft" 판으로 기록된다.
export const PRIVACY_VERSION = "2026-11-20-draft";

// 신청서 접수: 입력값과 첨부 파일을 한 번에 회사 서버(/api/submit.php)로 보낸다.
// kind: "corporate"(기업 심사 요청) | "inquiry"(푸터 상담 접수). files: [{ key, label, file }]
export async function submitApplication(kind, fields, files = []) {
  const body = new FormData();
  body.append("kind", kind);
  for (const [k, v] of Object.entries(fields)) {
    if (v != null && k !== "agree") body.append(k, String(v));
  }
  body.append("privacyAgreed", "1");
  body.append("privacyVersion", PRIVACY_VERSION);
  for (const { key, label, file } of files) {
    if (!file) continue;
    body.append(`file_${key}`, file, file.name);
    body.append(`label_${key}`, label);
  }
  const data = await apiRequest("submit.php", { method: "POST", body });
  return data.id;
}

export const KIND_LABEL = { corporate: "기업 심사 요청", inquiry: "상담 접수" };
export const STATUS_LABEL = { new: "접수", reviewing: "검토중", done: "완료", rejected: "반려" };
