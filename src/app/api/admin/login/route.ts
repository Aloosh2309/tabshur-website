import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createToken, COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json().catch(() => ({}));
  const validUser = username === (process.env.ADMIN_USERNAME || "admin");
  const hash = process.env.ADMIN_PASSWORD_HASH || "";
  const validPass = hash ? await bcrypt.compare(password || "", hash) : false;
  if (!validUser || !validPass) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }
  const token = await createToken(username);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 12,
    path: "/",
  });
  return res;
}
