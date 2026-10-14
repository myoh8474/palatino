"use client";

import { useState } from "react";
import Media from "./Media";

export default function ImageStudio() {
  const [password, setPassword] = useState("");
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function generate(event) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    setImage(null);

    try {
      const response = await fetch("/api/image-studio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-image-studio-password": password,
        },
        body: JSON.stringify({ prompt }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "이미지 생성 요청에 실패했습니다.");
      }

      setImage(result);
      setStatus("success");
    } catch (requestError) {
      setError(requestError.message || "이미지 생성 요청에 실패했습니다.");
      setStatus("error");
    }
  }

  const imageUrl = image ? `data:${image.mimeType};base64,${image.imageData}` : "";
  const extension = image?.mimeType?.split("/")[1]?.replace("jpeg", "jpg") || "png";

  return (
    <main className="image-studio">
      <div className="innerWrap image-studio-inner">
        <header className="image-studio-heading">
          <p className="image-studio-eyebrow">PRIVATE TOOL · GEMINI</p>
          <h1>이미지 스튜디오</h1>
          <p className="image-studio-lead">
            Nano Banana로 이미지를 만들고 결과를 내려받을 수 있습니다.
          </p>
        </header>

        <form className="image-studio-form" onSubmit={generate}>
          <div className="inquiry-field">
            <label htmlFor="image-studio-password">운영자 비밀번호</label>
            <input
              id="image-studio-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <div className="inquiry-field">
            <label htmlFor="image-studio-prompt">어떤 이미지를 만들까요?</label>
            <textarea
              id="image-studio-prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="예: 절제된 고급스러움이 느껴지는 호텔 라운지, 자연광, 와이드 구도"
              maxLength={2000}
              rows={6}
              required
            />
            <span className="image-studio-counter">{prompt.length} / 2000</span>
          </div>
          {error && (
            <p className="image-studio-error" role="alert">
              {error}
            </p>
          )}
          <button className="inquiry-submit" type="submit" disabled={status === "loading"}>
            {status === "loading" ? "이미지 생성 중…" : "이미지 생성"}
          </button>
        </form>

        {status === "loading" && (
          <p className="image-studio-status" role="status">
            생성에 잠시 시간이 걸릴 수 있습니다.
          </p>
        )}

        {image && (
          <section className="image-studio-result" aria-labelledby="image-studio-result-title">
            <div className="image-studio-result-heading">
              <h2 id="image-studio-result-title">생성 결과</h2>
              <a className="image-studio-download" href={imageUrl} download={`nano-banana-image.${extension}`}>
                이미지 다운로드
              </a>
            </div>
            <Media
              imageData={imageUrl}
              label="Nano Banana 생성 이미지"
              ratio="1:1"
              alt="Nano Banana가 생성한 이미지"
              className="image-studio-preview"
            />
          </section>
        )}

        <p className="image-studio-note">
          입력한 설명은 이미지 생성을 위해 Google Gemini API로 전송됩니다. 생성 이미지는 이 화면에서
          자동 저장되지 않으므로 다운로드해 보관하세요. 사용량에 따라 Google API 요금이 발생할 수
          있습니다.
        </p>
      </div>
    </main>
  );
}
