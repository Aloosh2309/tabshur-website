import { NextRequest, NextResponse } from "next/server";
import { readContent, writeContent } from "@/lib/content";
import type { ContactMessage } from "@/lib/types";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body?.name?.trim() || !body?.message?.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body?.email || "")) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const messages = await readContent<ContactMessage[]>("messages");
  const msg: ContactMessage = {
    id: `msg-${Date.now()}`,
    name: String(body.name).slice(0, 200),
    email: String(body.email).slice(0, 200),
    phone: String(body.phone || "").slice(0, 50),
    subject: String(body.subject || "").slice(0, 300),
    message: String(body.message).slice(0, 5000),
    at: new Date().toISOString(),
    read: false,
  };
  await writeContent("messages", [msg, ...messages]);
  return NextResponse.json({ ok: true });
}
