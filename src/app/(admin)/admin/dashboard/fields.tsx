"use client";
import { useRef, useState } from "react";
import type { L } from "@/lib/types";

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-bold text-chalk-ink/80">{label}</label>
      {children}
    </div>
  );
}

export function TextInput({
  value,
  onChange,
  dir,
  textarea,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  dir?: "ltr" | "rtl";
  textarea?: boolean;
  placeholder?: string;
}) {
  if (textarea) {
    return <textarea className="field" rows={4} dir={dir} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />;
  }
  return <input className="field" dir={dir} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />;
}

/** Bilingual {ar, en} input pair */
export function LInput({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: L;
  onChange: (v: L) => void;
  textarea?: boolean;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label={`${label} (عربي)`}>
        <TextInput dir="rtl" textarea={textarea} value={value?.ar || ""} onChange={(ar) => onChange({ ...value, ar })} />
      </Field>
      <Field label={`${label} (English)`}>
        <TextInput dir="ltr" textarea={textarea} value={value?.en || ""} onChange={(en) => onChange({ ...value, en })} />
      </Field>
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-stick transition ${checked ? "bg-chalk-red" : "bg-chalk-blush"}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "end-0.5" : "start-0.5"}`} />
      </button>
      <span className="text-sm font-bold">{label}</span>
    </label>
  );
}

export function ImageUpload({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const upload = async (file: File) => {
    setBusy(true);
    setErr("");
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    setBusy(false);
    if (!res.ok) {
      setErr("تعذّر رفع الملف — تأكد أن النوع صورة/فيديو وأن الحجم أقل من 25MB");
      return;
    }
    const { url } = await res.json();
    onChange(url);
  };

  return (
    <Field label={label}>
      <div className="flex items-center gap-4">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-20 w-28 rounded-xl border border-chalk-blush object-cover" />
        ) : (
          <div className="flex h-20 w-28 items-center justify-center rounded-xl border-2 border-dashed border-chalk-blush text-xs text-chalk-ink/40">
            لا توجد صورة
          </div>
        )}
        <div className="space-y-2">
          <button type="button" className="btn-ghost !px-4 !py-1.5 text-xs" onClick={() => ref.current?.click()} disabled={busy}>
            {busy ? "جارٍ الرفع…" : value ? "تغيير الصورة" : "رفع صورة"}
          </button>
          {value && (
            <button type="button" className="block text-xs font-bold text-chalk-red hover:underline" onClick={() => onChange("")}>
              إزالة
            </button>
          )}
        </div>
        <input ref={ref} type="file" accept="image/*,video/mp4,video/webm" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
      </div>
      {err && <p className="mt-1 text-xs font-bold text-chalk-red">{err}</p>}
    </Field>
  );
}

export function GalleryUpload({ value, onChange }: { value: string[]; onChange: (urls: string[]) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const upload = async (files: FileList) => {
    setBusy(true);
    const urls: string[] = [];
    for (const f of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", f);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      if (res.ok) urls.push((await res.json()).url);
    }
    setBusy(false);
    onChange([...value, ...urls]);
  };

  return (
    <Field label="معرض الصور">
      <div className="flex flex-wrap items-center gap-3">
        {value.map((u, i) => (
          <div key={i} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt="" className="h-20 w-28 rounded-xl border border-chalk-blush object-cover" />
            <button
              type="button"
              aria-label="حذف الصورة"
              onClick={() => onChange(value.filter((_, j) => j !== i))}
              className="absolute -end-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-chalk-red text-xs text-white"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => ref.current?.click()}
          disabled={busy}
          className="flex h-20 w-28 items-center justify-center rounded-xl border-2 border-dashed border-chalk-clay/50 text-2xl text-chalk-clay hover:bg-chalk-blush/50"
        >
          {busy ? "…" : "+"}
        </button>
        <input ref={ref} type="file" accept="image/*" multiple hidden onChange={(e) => e.target.files && upload(e.target.files)} />
      </div>
    </Field>
  );
}

export function ConfirmDelete({ onConfirm, what }: { onConfirm: () => void; what: string }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="text-sm font-bold text-chalk-red hover:underline" onClick={() => setAsking(true)}>
        حذف
      </button>
    );
  }
  return (
    <span className="flex items-center gap-2 text-sm">
      <span className="font-bold">حذف {what}؟</span>
      <button type="button" className="rounded-stick bg-chalk-red px-3 py-1 text-xs font-bold text-white" onClick={onConfirm}>
        نعم، احذف
      </button>
      <button type="button" className="rounded-stick bg-chalk-blush px-3 py-1 text-xs font-bold" onClick={() => setAsking(false)}>
        إلغاء
      </button>
    </span>
  );
}
