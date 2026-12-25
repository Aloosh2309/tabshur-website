"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Project, Service, Stat, Client, MediaItem, Category, Settings, ContactMessage, L } from "@/lib/types";
import { Field, TextInput, LInput, Toggle, ImageUpload, GalleryUpload, ConfirmDelete } from "./fields";

const TABS = [
  { id: "projects", label: "المشاريع" },
  { id: "services", label: "الخدمات" },
  { id: "stats", label: "الإحصائيات" },
  { id: "clients", label: "العملاء" },
  { id: "media", label: "الوسائط" },
  { id: "categories", label: "التصنيفات" },
  { id: "messages", label: "الرسائل" },
  { id: "settings", label: "إعدادات الموقع" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const emptyL: L = { ar: "", en: "" };
const uid = (p: string) => `${p}-${Date.now()}-${Math.floor(Math.random() * 1e4)}`;
const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9\u0600-\u06FF]+/g, "-").replace(/^-+|-+$/g, "") || uid("project");

export default function Dashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("projects");
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [dirty, setDirty] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    (async () => {
      const names = ["projects", "services", "stats", "clients", "media", "categories", "messages", "settings"];
      const results = await Promise.all(names.map((n) => fetch(`/api/admin/content/${n}`).then((r) => r.json())));
      setData(Object.fromEntries(names.map((n, i) => [n, results[i]])));
    })();
  }, []);

  const update = (name: string, value: unknown) => {
    setData((d) => ({ ...d!, [name]: value }));
    setDirty((s) => new Set(s).add(name));
  };

  const save = async () => {
    if (!data) return;
    setSaving(true);
    for (const name of Array.from(dirty)) {
      await fetch(`/api/admin/content/${name}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data[name]),
      });
    }
    setSaving(false);
    setDirty(new Set());
    setToast("تم الحفظ والنشر ✓");
    setTimeout(() => setToast(""), 2500);
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const unread = useMemo(
    () => ((data?.messages as ContactMessage[]) || []).filter((m) => !m.read).length,
    [data]
  );

  if (!data) {
    return <main className="flex min-h-screen items-center justify-center text-lg font-bold">جارٍ التحميل…</main>;
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-chalk-blush bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3">
            <Image src="/brand/logo-mark.png" alt="" width={36} height={27} />
            <span className="font-bold">لوحة تحكم طبشور</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/ar" target="_blank" className="text-sm font-bold text-chalk-ink/60 hover:text-chalk-red">عرض الموقع ↗</a>
            <button onClick={save} disabled={saving || dirty.size === 0} className="btn-primary !px-5 !py-2 text-sm disabled:opacity-40">
              {saving ? "جارٍ الحفظ…" : dirty.size > 0 ? `حفظ ونشر (${dirty.size})` : "لا تغييرات"}
            </button>
            <button onClick={logout} className="text-sm font-bold text-chalk-red hover:underline">خروج</button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 pb-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap rounded-stick px-4 py-1.5 text-sm font-bold transition ${
                tab === t.id ? "bg-chalk-red text-white" : "text-chalk-ink/70 hover:bg-chalk-blush"
              }`}
            >
              {t.label}
              {t.id === "messages" && unread > 0 && (
                <span className="ms-1.5 rounded-full bg-chalk-peach px-1.5 text-xs text-chalk-ink">{unread}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      {toast && <div className="fixed bottom-6 start-6 z-50 rounded-stick bg-chalk-ink px-5 py-2.5 text-sm font-bold text-white shadow-lg">{toast}</div>}

      <main className="mx-auto max-w-6xl px-5 py-8">
        {tab === "projects" && <ProjectsEditor projects={data.projects as Project[]} categories={data.categories as Category[]} onChange={(v) => update("projects", v)} />}
        {tab === "services" && <ServicesEditor items={data.services as Service[]} onChange={(v) => update("services", v)} />}
        {tab === "stats" && <StatsEditor items={data.stats as Stat[]} onChange={(v) => update("stats", v)} />}
        {tab === "clients" && <ClientsEditor items={data.clients as Client[]} onChange={(v) => update("clients", v)} />}
        {tab === "media" && <MediaEditor items={data.media as MediaItem[]} onChange={(v) => update("media", v)} />}
        {tab === "categories" && <CategoriesEditor items={data.categories as Category[]} onChange={(v) => update("categories", v)} />}
        {tab === "messages" && <MessagesViewer items={data.messages as ContactMessage[]} onChange={(v) => update("messages", v)} />}
        {tab === "settings" && <SettingsEditor settings={data.settings as Settings} onChange={(v) => update("settings", v)} />}
      </main>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="rounded-3xl border border-chalk-blush bg-white p-6">{children}</div>;
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="btn-ghost w-full border-dashed !py-3">
      + {label}
    </button>
  );
}

/* ---------- Projects ---------- */
function ProjectsEditor({ projects, categories, onChange }: { projects: Project[]; categories: Category[]; onChange: (v: Project[]) => void }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const set = (i: number, patch: Partial<Project>) => onChange(projects.map((p, j) => (j === i ? { ...p, ...patch } : p)));

  const add = () => {
    const p: Project = {
      id: uid("pr"), slug: "", title: { ...emptyL }, category: categories[0]?.id || "", client: { ...emptyL },
      location: { ...emptyL }, size: { ...emptyL }, duration: { ...emptyL }, services: { ...emptyL },
      description: { ...emptyL }, cover: "", gallery: [], featured: false, published: false,
    };
    onChange([p, ...projects]);
    setOpenId(p.id);
  };

  return (
    <div className="space-y-4">
      <AddButton label="إضافة مشروع جديد" onClick={add} />
      {projects.map((p, i) => (
        <Card key={p.id}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button className="flex items-center gap-3 text-start" onClick={() => setOpenId(openId === p.id ? null : p.id)}>
              {p.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.cover} alt="" className="h-12 w-16 rounded-lg object-cover" />
              ) : (
                <span className="flex h-12 w-16 items-center justify-center rounded-lg bg-chalk-blush text-xs">بلا صورة</span>
              )}
              <span>
                <span className="block font-bold">{p.title.ar || p.title.en || "مشروع بدون عنوان"}</span>
                <span className="text-xs text-chalk-ink/50">{p.slug || "—"}</span>
              </span>
            </button>
            <div className="flex items-center gap-4">
              <span className={`rounded-stick px-3 py-1 text-xs font-bold ${p.published ? "bg-green-100 text-green-800" : "bg-chalk-blush text-chalk-ink/60"}`}>
                {p.published ? "منشور" : "مسودة"}
              </span>
              {p.featured && <span className="rounded-stick bg-chalk-peach/50 px-3 py-1 text-xs font-bold">مميز</span>}
              <ConfirmDelete what="المشروع" onConfirm={() => onChange(projects.filter((_, j) => j !== i))} />
            </div>
          </div>

          {openId === p.id && (
            <div className="mt-6 space-y-5 border-t border-chalk-blush pt-6">
              <LInput label="عنوان المشروع" value={p.title} onChange={(title) => set(i, { title, slug: p.slug || slugify(title.en || title.ar) })} />
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="الرابط (slug)">
                  <TextInput dir="ltr" value={p.slug} onChange={(slug) => set(i, { slug: slugify(slug) })} />
                </Field>
                <Field label="التصنيف">
                  <select className="field" value={p.category} onChange={(e) => set(i, { category: e.target.value })}>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.label.ar}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <LInput label="العميل" value={p.client} onChange={(client) => set(i, { client })} />
              <LInput label="الموقع" value={p.location} onChange={(location) => set(i, { location })} />
              <LInput label="حجم المشروع" value={p.size} onChange={(size) => set(i, { size })} />
              <LInput label="المدة" value={p.duration} onChange={(duration) => set(i, { duration })} />
              <LInput label="الخدمات المقدمة" value={p.services} onChange={(services) => set(i, { services })} />
              <LInput label="الوصف" textarea value={p.description} onChange={(description) => set(i, { description })} />
              <ImageUpload label="صورة الغلاف" value={p.cover} onChange={(cover) => set(i, { cover })} />
              <GalleryUpload value={p.gallery} onChange={(gallery) => set(i, { gallery })} />
              <div className="flex flex-wrap gap-8">
                <Toggle label="منشور" checked={p.published} onChange={(published) => set(i, { published })} />
                <Toggle label="مميز في الرئيسية" checked={p.featured} onChange={(featured) => set(i, { featured })} />
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}

/* ---------- Services ---------- */
const ICON_OPTIONS = ["story", "campaign", "experience", "content", "identity", "strategy"];
function ServicesEditor({ items, onChange }: { items: Service[]; onChange: (v: Service[]) => void }) {
  const set = (i: number, patch: Partial<Service>) => onChange(items.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  return (
    <div className="space-y-4">
      <AddButton label="إضافة خدمة" onClick={() => onChange([{ id: uid("svc"), icon: "story", title: { ...emptyL }, desc: { ...emptyL } }, ...items])} />
      {items.map((s, i) => (
        <Card key={s.id}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Field label="الأيقونة">
                <select className="field !w-44" value={s.icon} onChange={(e) => set(i, { icon: e.target.value })}>
                  {ICON_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <ConfirmDelete what="الخدمة" onConfirm={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
            <LInput label="اسم الخدمة" value={s.title} onChange={(title) => set(i, { title })} />
            <LInput label="الوصف" textarea value={s.desc} onChange={(desc) => set(i, { desc })} />
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ---------- Stats ---------- */
function StatsEditor({ items, onChange }: { items: Stat[]; onChange: (v: Stat[]) => void }) {
  const set = (i: number, patch: Partial<Stat>) => onChange(items.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  return (
    <div className="space-y-4">
      <AddButton label="إضافة إحصائية" onClick={() => onChange([...items, { id: uid("st"), value: 0, suffix: "+", label: { ...emptyL } }])} />
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((s, i) => (
          <Card key={s.id}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Field label="الرقم">
                  <input type="number" className="field" dir="ltr" value={s.value} onChange={(e) => set(i, { value: Number(e.target.value) || 0 })} />
                </Field>
                <Field label="اللاحقة (+ / M+ / %)">
                  <TextInput dir="ltr" value={s.suffix} onChange={(suffix) => set(i, { suffix })} />
                </Field>
              </div>
              <LInput label="التسمية" value={s.label} onChange={(label) => set(i, { label })} />
              <ConfirmDelete what="الإحصائية" onConfirm={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------- Clients ---------- */
function ClientsEditor({ items, onChange }: { items: Client[]; onChange: (v: Client[]) => void }) {
  const set = (i: number, patch: Partial<Client>) => onChange(items.map((c, j) => (j === i ? { ...c, ...patch } : c)));
  return (
    <div className="space-y-4">
      <AddButton label="إضافة عميل" onClick={() => onChange([{ id: uid("cl"), name: "", logo: "" }, ...items])} />
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((c, i) => (
          <Card key={c.id}>
            <div className="space-y-4">
              <Field label="اسم العميل">
                <TextInput value={c.name} onChange={(name) => set(i, { name })} />
              </Field>
              <ImageUpload label="الشعار" value={c.logo} onChange={(logo) => set(i, { logo })} />
              <ConfirmDelete what="العميل" onConfirm={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------- Media ---------- */
function MediaEditor({ items, onChange }: { items: MediaItem[]; onChange: (v: MediaItem[]) => void }) {
  const set = (i: number, patch: Partial<MediaItem>) => onChange(items.map((m, j) => (j === i ? { ...m, ...patch } : m)));
  return (
    <div className="space-y-4">
      <AddButton label="إضافة وسائط" onClick={() => onChange([{ id: uid("md"), title: { ...emptyL }, type: "youtube", url: "", published: false }, ...items])} />
      {items.map((m, i) => (
        <Card key={m.id}>
          <div className="space-y-4">
            <LInput label="العنوان" value={m.title} onChange={(title) => set(i, { title })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="النوع">
                <select className="field" value={m.type} onChange={(e) => set(i, { type: e.target.value as MediaItem["type"] })}>
                  <option value="youtube">YouTube</option>
                  <option value="instagram">Instagram</option>
                  <option value="video">ملف فيديو مرفوع</option>
                </select>
              </Field>
              <Field label="الرابط (URL)">
                <TextInput dir="ltr" value={m.url} onChange={(url) => set(i, { url })} placeholder="https://…" />
              </Field>
            </div>
            <ImageUpload label="صورة مصغّرة (اختياري)" value={m.thumb || ""} onChange={(thumb) => set(i, { thumb })} />
            <div className="flex items-center justify-between">
              <Toggle label="منشور" checked={m.published} onChange={(published) => set(i, { published })} />
              <ConfirmDelete what="الوسائط" onConfirm={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ---------- Categories ---------- */
function CategoriesEditor({ items, onChange }: { items: Category[]; onChange: (v: Category[]) => void }) {
  const set = (i: number, patch: Partial<Category>) => onChange(items.map((c, j) => (j === i ? { ...c, ...patch } : c)));
  return (
    <div className="space-y-4">
      <AddButton label="إضافة تصنيف" onClick={() => onChange([...items, { id: uid("cat"), label: { ...emptyL } }])} />
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((c, i) => (
          <Card key={c.id}>
            <div className="space-y-4">
              <Field label="المعرّف (يستخدم في الروابط)">
                <TextInput dir="ltr" value={c.id} onChange={(id) => set(i, { id: slugify(id) })} />
              </Field>
              <LInput label="الاسم" value={c.label} onChange={(label) => set(i, { label })} />
              <ConfirmDelete what="التصنيف" onConfirm={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------- Messages ---------- */
function MessagesViewer({ items, onChange }: { items: ContactMessage[]; onChange: (v: ContactMessage[]) => void }) {
  if (items.length === 0) return <p className="py-16 text-center text-chalk-ink/60">لا توجد رسائل بعد.</p>;
  return (
    <div className="space-y-4">
      {items.map((m, i) => (
        <Card key={m.id}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-bold">{m.name} {!m.read && <span className="ms-2 rounded-stick bg-chalk-peach/60 px-2 py-0.5 text-xs">جديدة</span>}</p>
              <p className="text-sm text-chalk-ink/60" dir="ltr">{m.email}{m.phone ? ` · ${m.phone}` : ""}</p>
              {m.subject && <p className="mt-1 text-sm font-bold">{m.subject}</p>}
              <p className="mt-2 whitespace-pre-line leading-7">{m.message}</p>
              <p className="mt-2 text-xs text-chalk-ink/40" dir="ltr">{new Date(m.at).toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-4">
              {!m.read && (
                <button className="text-sm font-bold text-chalk-clay hover:underline" onClick={() => onChange(items.map((x, j) => (j === i ? { ...x, read: true } : x)))}>
                  تمييز كمقروءة
                </button>
              )}
              <ConfirmDelete what="الرسالة" onConfirm={() => onChange(items.filter((_, j) => j !== i))} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ---------- Settings ---------- */
function SettingsEditor({ settings, onChange }: { settings: Settings; onChange: (v: Settings) => void }) {
  const s = settings;
  const why = s.why || { title: { ar: "", en: "" }, body: { ar: "", en: "" } };
  const socialKeys = ["instagram", "twitter", "linkedin", "youtube", "tiktok", "whatsapp"];
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-5 text-lg font-bold text-chalk-red">الواجهة الرئيسية (Hero)</h2>
        <div className="space-y-4">
          <LInput label="السطر التمهيدي" value={s.hero.eyebrow} onChange={(eyebrow) => onChange({ ...s, hero: { ...s.hero, eyebrow } })} />
          <LInput label="العنوان الرئيسي" value={s.hero.title} onChange={(title) => onChange({ ...s, hero: { ...s.hero, title } })} />
          <LInput label="النص التعريفي" textarea value={s.hero.subtitle} onChange={(subtitle) => onChange({ ...s, hero: { ...s.hero, subtitle } })} />
          <LInput label="زر الأعمال" value={s.hero.ctaWork} onChange={(ctaWork) => onChange({ ...s, hero: { ...s.hero, ctaWork } })} />
          <LInput label="زر التواصل" value={s.hero.ctaContact} onChange={(ctaContact) => onChange({ ...s, hero: { ...s.hero, ctaContact } })} />
        </div>
      </Card>
      <Card>
        <h2 className="mb-5 text-lg font-bold text-chalk-red">من نحن</h2>
        <div className="space-y-4">
          <LInput label="العنوان" value={s.about.title} onChange={(title) => onChange({ ...s, about: { ...s.about, title } })} />
          <LInput label="النص" textarea value={s.about.body} onChange={(body) => onChange({ ...s, about: { ...s.about, body } })} />
        </div>
      </Card>
      <Card>
        <h2 className="mb-5 text-lg font-bold text-chalk-red">لماذا طبشور؟</h2>
        <div className="space-y-4">
          <LInput label="العنوان" value={why.title} onChange={(title) => onChange({ ...s, why: { ...why, title } })} />
          <LInput label="النص" textarea value={why.body} onChange={(body) => onChange({ ...s, why: { ...why, body } })} />
        </div>
      </Card>
      <Card>
        <h2 className="mb-5 text-lg font-bold text-chalk-red">رسالة المؤسس</h2>
        <div className="space-y-4">
          <Toggle label="إظهار القسم" checked={s.founder.show} onChange={(show) => onChange({ ...s, founder: { ...s.founder, show } })} />
          <LInput label="الاسم" value={s.founder.name} onChange={(name) => onChange({ ...s, founder: { ...s.founder, name } })} />
          <LInput label="المسمى" value={s.founder.role} onChange={(role) => onChange({ ...s, founder: { ...s.founder, role } })} />
          <LInput label="الاقتباس" textarea value={s.founder.quote} onChange={(quote) => onChange({ ...s, founder: { ...s.founder, quote } })} />
          <ImageUpload label="الصورة" value={s.founder.image} onChange={(image) => onChange({ ...s, founder: { ...s.founder, image } })} />
        </div>
      </Card>
      <Card>
        <h2 className="mb-5 text-lg font-bold text-chalk-red">معلومات التواصل</h2>
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="البريد الإلكتروني"><TextInput dir="ltr" value={s.contact.email} onChange={(email) => onChange({ ...s, contact: { ...s.contact, email } })} /></Field>
            <Field label="رقم الهاتف"><TextInput dir="ltr" value={s.contact.phone} onChange={(phone) => onChange({ ...s, contact: { ...s.contact, phone } })} /></Field>
          </div>
          <LInput label="العنوان" value={s.contact.address} onChange={(address) => onChange({ ...s, contact: { ...s.contact, address } })} />
          <Field label="رابط تضمين خرائط جوجل (Embed URL)">
            <TextInput dir="ltr" value={s.contact.mapEmbed} onChange={(mapEmbed) => onChange({ ...s, contact: { ...s.contact, mapEmbed } })} />
          </Field>
        </div>
      </Card>
      <Card>
        <h2 className="mb-5 text-lg font-bold text-chalk-red">روابط التواصل الاجتماعي</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {socialKeys.map((k) => (
            <Field key={k} label={k}>
              <TextInput dir="ltr" value={s.social[k] || ""} placeholder="https://…" onChange={(v) => onChange({ ...s, social: { ...s.social, [k]: v } })} />
            </Field>
          ))}
        </div>
      </Card>
      <Card>
        <h2 className="mb-5 text-lg font-bold text-chalk-red">تحسين محركات البحث (SEO)</h2>
        <div className="space-y-4">
          <LInput label="عنوان الموقع" value={s.seo.title} onChange={(title) => onChange({ ...s, seo: { ...s.seo, title } })} />
          <LInput label="الوصف" textarea value={s.seo.description} onChange={(description) => onChange({ ...s, seo: { ...s.seo, description } })} />
        </div>
      </Card>
    </div>
  );
}
