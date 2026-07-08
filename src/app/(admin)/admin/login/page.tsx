"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    setBusy(false);
    if (res.ok) router.push("/admin/dashboard");
    else setError("بيانات الدخول غير صحيحة");
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-sm rounded-3xl border border-chalk-blush bg-white p-8 shadow-sm">
        <Image src="/brand/logo-full.png" alt="طبشور" width={150} height={56} className="mx-auto h-12 w-auto" />
        <h1 className="mt-6 text-center text-xl font-bold">لوحة التحكم</h1>
        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="u" className="mb-1.5 block text-sm font-bold">اسم المستخدم</label>
            <input id="u" className="field" dir="ltr" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
          </div>
          <div>
            <label htmlFor="p" className="mb-1.5 block text-sm font-bold">كلمة المرور</label>
            <input id="p" type="password" className="field" dir="ltr" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" onKeyDown={(e) => e.key === "Enter" && submit()} />
          </div>
          {error && <p className="text-sm font-bold text-chalk-red">{error}</p>}
          <button onClick={submit} disabled={busy} className="btn-primary w-full disabled:opacity-60">
            {busy ? "جارٍ الدخول…" : "تسجيل الدخول"}
          </button>
        </div>
      </div>
    </main>
  );
}
