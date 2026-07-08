import { promises as fs } from "fs";
import path from "path";

const COLLECTIONS = [
  "settings",
  "services",
  "projects",
  "stats",
  "clients",
  "media",
  "messages",
  "categories",
] as const;
export type Collection = (typeof COLLECTIONS)[number];

export function isCollection(x: string): x is Collection {
  return (COLLECTIONS as readonly string[]).includes(x);
}

const CONTENT_DIR = path.join(process.cwd(), "content");
const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
const BLOB_PREFIX = "tabshur-content";

// In-memory cache to avoid re-reading on every request within a server instance
const cache = new Map<string, { data: unknown; at: number }>();
const CACHE_MS = 5_000;

async function readLocal(name: Collection): Promise<unknown> {
  const raw = await fs.readFile(path.join(CONTENT_DIR, `${name}.json`), "utf-8");
  return JSON.parse(raw);
}

async function readBlob(name: Collection): Promise<unknown> {
  const { list } = await import("@vercel/blob");
  const { blobs } = await list({ prefix: `${BLOB_PREFIX}/${name}.json` });
  if (blobs.length === 0) return readLocal(name); // fall back to seed content
  const res = await fetch(blobs[0].url, { cache: "no-store" });
  return res.json();
}

export async function readContent<T = unknown>(name: Collection): Promise<T> {
  const hit = cache.get(name);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.data as T;
  const data = useBlob ? await readBlob(name) : await readLocal(name);
  cache.set(name, { data, at: Date.now() });
  return data as T;
}

export async function writeContent(name: Collection, data: unknown): Promise<void> {
  const json = JSON.stringify(data, null, 2);
  if (useBlob) {
    const { put } = await import("@vercel/blob");
    await put(`${BLOB_PREFIX}/${name}.json`, json, {
      access: "public",
      addRandomSuffix: false,
      contentType: "application/json",
    });
  } else {
    await fs.writeFile(path.join(CONTENT_DIR, `${name}.json`), json, "utf-8");
  }
  cache.set(name, { data, at: Date.now() });
}

export async function saveUpload(file: File): Promise<string> {
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filename = `${Date.now()}-${safe}`;
  if (useBlob) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`tabshur-uploads/${filename}`, file, { access: "public" });
    return blob.url;
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, filename), buf);
  return `/uploads/${filename}`;
}
