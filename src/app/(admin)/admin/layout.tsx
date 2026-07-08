import type { Metadata } from "next";
import "../../globals.css";

export const metadata: Metadata = {
  title: "لوحة تحكم طبشور",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/favicon-src.png" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-chalk-paper">{children}</body>
    </html>
  );
}
