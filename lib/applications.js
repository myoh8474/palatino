"use client";

import { supabase, errorMessage } from "./supabase";

// 개인정보 수집·이용 동의 문구의 판(版). 문구를 바꾸면 이 값도 바꾼다 → 신청서마다 어떤 문구에 동의했는지 남는다.
// [확정 필요: 개인정보 수집·이용 동의 문구와 보유 기간] — 확정 전이라 "draft" 판으로 기록된다.
export const PRIVACY_VERSION = "2026-11-20-draft";

const FILE_TYPES = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};
const MAX_FILE = 10 * 1024 * 1024;

// 신청서 접수 (2026-12-04 Supabase):
// 1) 첨부를 비공개 저장소 application-files 의 applications/{무작위}/ 폴더에 올린다(방문자는 올리기만, 보기는 관리자만)
// 2) submit_application() 함수가 입력값 검사·도배 방지·첨부 확인 후 저장한다
// kind: "corporate"(기업 심사 요청) | "inquiry"(푸터 상담 접수). files: [{ key, label, file }]
export async function submitApplication(kind, fields, files = []) {
  const db = supabase();
  const folder = `applications/${crypto.randomUUID()}`;
  const attachments = [];

  for (const { key, label, file } of files) {
    if (!file) continue;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (!FILE_TYPES[ext]) throw new Error("첨부 파일 형식을 확인해 주세요. (PDF · PPT · JPG · PNG)");
    if (file.size > MAX_FILE) throw new Error("첨부 파일은 10MB 이하만 올릴 수 있습니다.");
    const path = `${folder}/${key.replace(/[^A-Za-z]/g, "") || "file"}.${ext}`;
    const { error } = await db.storage.from("application-files").upload(path, file, { contentType: FILE_TYPES[ext], upsert: false });
    if (error) throw new Error(errorMessage(error, "첨부 파일을 올리지 못했습니다. 다시 시도해 주세요."));
    attachments.push({ key, label, path, name: file.name });
  }

  const payload = { kind, privacyAgreed: true, privacyVersion: PRIVACY_VERSION, attachments };
  for (const [k, v] of Object.entries(fields)) {
    if (v != null && k !== "agree") payload[k] = String(v);
  }
  const { data, error } = await db.rpc("submit_application", { payload });
  if (error) throw new Error(errorMessage(error, "접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요."));
  return data;
}

export const KIND_LABEL = { corporate: "기업 심사 요청", inquiry: "상담 접수" };
export const STATUS_LABEL = { new: "접수", reviewing: "검토중", done: "완료", rejected: "반려" };
