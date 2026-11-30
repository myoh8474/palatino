"use client";
// 심사위원 리스트 — 한 사람이 한 줄(사진 · 역할 · 이름 · 대표 경력 · 약력 보기). (2026-10-26 사용자 선택 시안)
// "약력 보기"를 누르면 그 줄 아래에 학력·약력이 펼쳐지고, 다시 누르면 접힌다.
// 다른 줄을 누르면 앞 줄은 닫히고 그 줄이 펼쳐진다(한 번에 하나). 마우스 올리기로 여는 방식은 쓰지 않음 (2026-10-26 사용자 결정)
// judges: [{ role, name, photo(null이면 사진 자리 없음), summary: [문장], edu: [[기간, 내용]], career: [[기간, 내용]] }] — 비어 있는 항목은 표시하지 않음
import { useId, useState } from "react";
import Media from "./Media";

// 비어 있는 항목은 표시하지 않는다 (2026-11-30 [확정 필요] 표시 삭제 — 사용자 요청)
function History({ title, rows, cols = false }) {
  if (!rows.length) return null;
  return (
    <div className="judgeHist">
      <h5>{title}</h5>
      <dl className={cols ? "is-cols" : ""}>
        {rows.map(([when, what], i) => (
          <div key={i}>
            <dt>{when}</dt>
            <dd>{what}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function JudgeRow({ judge, index, open, onToggle }) {
  const id = useId();
  return (
    <li className={`judgeRow${open ? " is-open" : ""}${judge.photo ? "" : " no-photo"}`}>
      <div className="judgeRow-main">
        {/* photo가 없으면 사진 자리 자체를 빼고 글이 왼쪽부터 (2026-11-30) */}
        {judge.photo && <Media className="photo" src={judge.photo} label={`${judge.role} 프로필 사진`} ratio="5:6" />}
        <div className="judgeRow-info">
          <p className="judgeRole">{judge.role}</p>
          <h4>{judge.name}</h4>
          {judge.summary.length > 0 && (
            <ul className="judgeSum">
              {judge.summary.map((s) => <li key={s}>{s}</li>)}
            </ul>
          )}
        </div>
        {/* 약력 보기 — 줄 오른쪽 끝 (휴대폰은 글 아래) */}
        <button type="button" className="judgeToggle" aria-expanded={open} aria-controls={`${id}-detail`} onClick={onToggle}>
          {open ? "약력 닫기" : "약력 보기"} <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </div>
      <div className="judgeRow-detail" id={`${id}-detail`} hidden={!open} aria-label={`${judge.name || judge.role} 학력·약력`} data-index={index}>
        <History title="학력" rows={judge.edu} />
        <History title="약력" rows={judge.career} cols={judge.career.length > 8} />
      </div>
    </li>
  );
}

export default function JudgeList({ judges }) {
  const [openIndex, setOpenIndex] = useState(-1); // 펼쳐진 줄 (-1 = 없음)
  return (
    <ol className="judgeRows">
      {judges.map((j, i) => (
        <JudgeRow
          judge={j}
          index={i}
          key={j.role}
          open={openIndex === i}
          onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
        />
      ))}
    </ol>
  );
}
