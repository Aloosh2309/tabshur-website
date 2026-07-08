import { NextRequest, NextResponse } from "next/server";
import { saveUpload } from "@/lib/content";

export const runtime = "nodejs";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif", "video/mp4", "video/webm"];
const MAX = 25 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "no_file" }, { status: 400 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "type_not_allowed" }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "too_large" }, { status: 400 });
  const url = await saveUpload(file);
  return NextResponse.json({ url });
}
