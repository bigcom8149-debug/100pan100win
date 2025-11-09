import "@/styles/globals.css";
import Link from "next/link";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="border-b bg-white/70 backdrop-blur">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="font-bold">100전100패</Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/" className="hover:underline">홈</Link>
              <Link href="/episodes" className="hover:underline">시즌요약</Link>
              <Link href="/rules" className="hover:underline">규칙</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 bg-gray-900 text-gray-200">
          <div className="container py-8 text-sm">
            <p>© {new Date().getFullYear()} 100전100패 — 정보·오락용, 실전 권유 아님.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
