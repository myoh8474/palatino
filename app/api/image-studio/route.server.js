import { timingSafeEqual } from "node:crypto";
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const MODEL = "gemini-nano-banana-2.1";
const MAX_PROMPT_LENGTH = 2000;

function matchesSecret(provided, expected) {
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);
  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  );
}

export async function POST(request) {
  const adminPassword = process.env.IMAGE_STUDIO_PASSWORD;
  if (!adminPassword) {
    return NextResponse.json(
      { error: "이미지 스튜디오 관리자 비밀번호가 설정되지 않았습니다." },
      { status: 503 }
    );
  }

  const providedPassword = request.headers.get("x-image-studio-password") ?? "";
  if (!matchesSecret(providedPassword, adminPassword)) {
    return NextResponse.json({ error: "관리자 비밀번호를 확인해 주세요." }, { status: 401 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "서버에 Gemini API 키가 설정되지 않았습니다." },
      { status: 503 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_384) {
    return NextResponse.json({ error: "요청 크기가 너무 큽니다." }, { status: 413 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "요청 본문이 올바른 JSON이 아닙니다." }, { status: 400 });
  }

  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) {
    return NextResponse.json({ error: "이미지 설명을 입력해 주세요." }, { status: 400 });
  }
  if (prompt.length > MAX_PROMPT_LENGTH) {
    return NextResponse.json(
      { error: `이미지 설명은 ${MAX_PROMPT_LENGTH}자 이내로 입력해 주세요.` },
      { status: 400 }
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const interaction = await ai.interactions.create({
      model: MODEL,
      input: prompt,
    });
    const generatedImage = interaction.output_image;

    if (!generatedImage?.data) {
      return NextResponse.json(
        { error: "모델에서 이미지를 받지 못했습니다. 설명을 바꿔 다시 시도해 주세요." },
        { status: 502 }
      );
    }

    const mimeType = ["image/png", "image/jpeg", "image/webp"].includes(
      generatedImage.mime_type
    )
      ? generatedImage.mime_type
      : "image/png";

    return NextResponse.json(
      { imageData: generatedImage.data, mimeType },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const status = Number(error?.status);
    console.error("[image-studio] Gemini request failed", {
      name: error?.name ?? "Error",
      status: Number.isInteger(status) ? status : undefined,
    });

    if (status === 429) {
      return NextResponse.json(
        { error: "Gemini 사용 한도에 도달했습니다. 요금제와 사용량을 확인해 주세요." },
        { status: 429 }
      );
    }
    if (status === 401 || status === 403) {
      return NextResponse.json(
        { error: "Gemini API 키가 유효하지 않거나 이미지 모델 사용 권한이 없습니다." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { error: "이미지 생성에 실패했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 502 }
    );
  }
}
