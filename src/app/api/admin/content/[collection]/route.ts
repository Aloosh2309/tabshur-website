import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { readContent, writeContent, isCollection } from "@/lib/content";

export const runtime = "nodejs";

export async function GET(_req: NextRequest, { params }: { params: { collection: string } }) {
  if (!isCollection(params.collection)) return NextResponse.json({ error: "unknown_collection" }, { status: 404 });
  const data = await readContent(params.collection);
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest, { params }: { params: { collection: string } }) {
  if (!isCollection(params.collection)) return NextResponse.json({ error: "unknown_collection" }, { status: 404 });
  const data = await req.json().catch(() => undefined);
  if (data === undefined) return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  await writeContent(params.collection, data);
  // Refresh public pages immediately
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
