"use client";
// 심사위원 리스트 — 한 사람이 한 줄(사진 · 역할 · 이름 · 대표 경력 · 약력 보기). (2026-10-26 사용자 선택 시안)
// "약력 보기"를 누르면 그 줄 아래에 학력·약력이 펼쳐지고, 다시 누르면 접힌다.
// 다른 줄을 누르면 앞 줄은 닫히고 그 줄이 펼쳐진다(한 번에 하나). 마우스 올리기로 여는 방식은 쓰지 않음 (2026-10-26 사용자 결정)
// judges: [{ role, name, photo, summary: [문장], edu: [[기간, 내용]], career: [[기간, 내용]] }] — 비어 있으면 [확정 필요]로 표시
import { useId, useState } from "react";
import Media from "./Media";

function History({ title, rows, cols = false }) {
  return (
    <div className="judgeHist">
      <h5>{title}</h5>
      {rows.length ? (
        <dl className={cols ? "is-cols" : ""}>
          {rows.map(([when, what], i) => (
            <div key={i}>
              <dt>{when}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="judgeTbd">[확정 필요: {title}]</p>
      )}
    </div>
  );
}

function JudgeRow({ judge, index, open, onToggle }) {
  const id = useId();
  return (
    <li className={`judgeRow${open ? " is-open" : ""}`}>
      <div className="judgeRow-main">
        <Media className="photo" src={judge.photo} label={`${judge.role} 프로필 사진`} ratio="5:6" />
        <div className="judgeRow-info">
          <p className="judgeRole">{judge.role}</p>
          <h4>{judge.name}</h4>
          {judge.summary.length ? (
            <ul className="judgeSum">
              {judge.summary.map((s) => <li key={s}>{s}</li>)}
            </ul>
          ) : (
            <p className="judgeTbd">[확정 필요: 대표 경력]</p>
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
