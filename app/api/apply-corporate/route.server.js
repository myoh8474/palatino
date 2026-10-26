import { NextResponse } from "next/server";
import { required, isPhone } from "@/lib/validate";

export async function POST(request) {
  const data = await request.json().catch(() => null);
  if (!data) {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const missing = required(
    ["companyName", "ceoName", "industry", "phone", "introduction"],
    data
  );
  if (missing.length) {
    return NextResponse.json(
      { error: `다음 항목을 입력해 주세요: ${missing.join(", ")}` },
      { status: 400 }
    );
  }
  if (!isPhone(data.phone)) {
    return NextResponse.json({ error: "연락처 형식이 올바르지 않습니다." }, { status: 400 });
  }

  console.log("[apply-corporate] new submission", {
    receivedAt: new Date().toISOString(),
    ...data,
  });

  return NextResponse.json({ ok: true });
}
