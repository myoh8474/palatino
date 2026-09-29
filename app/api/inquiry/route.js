import { NextResponse } from "next/server";
import { required, isEmail, isPhone } from "@/lib/validate";

export async function POST(request) {
  const data = await request.json().catch(() => null);
  if (!data) {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const missing = required(["category", "name", "phone", "email", "message"], data);
  if (missing.length) {
    return NextResponse.json(
      { error: `다음 항목을 입력해 주세요: ${missing.join(", ")}` },
      { status: 400 }
    );
  }
  if (!isEmail(data.email)) {
    return NextResponse.json({ error: "이메일 형식이 올바르지 않습니다." }, { status: 400 });
  }
  if (!isPhone(data.phone)) {
    return NextResponse.json({ error: "연락처 형식이 올바르지 않습니다." }, { status: 400 });
  }

  console.log("[inquiry] new submission", {
    receivedAt: new Date().toISOString(),
    ...data,
  });

  return NextResponse.json({ ok: true });
}
