import { NextResponse } from "next/server";
import {
  clearAdminCookie,
  createAdminSession,
  getExpectedAdminPassword,
  setAdminCookie,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const password = body.password ?? "";

    if (password !== getExpectedAdminPassword()) {
      return NextResponse.json(
        { error: "ভুল পাসওয়ার্ড! আবার চেষ্টা করুন।" },
        { status: 401 }
      );
    }

    const token = await createAdminSession();
    await setAdminCookie(token);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  await clearAdminCookie();
  return NextResponse.json({ ok: true });
}
