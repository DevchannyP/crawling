import "./../styles/globals.css";
import Providers from "@/components/providers/Providers";

export const metadata = { title: "CRAWLING-SAAS", description: "API Registry (UI-01)" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <Providers>
          <div className="mx-auto max-w-7xl p-4">
            <header className="mb-6 flex items-center justify-between">
              <h1 className="text-2xl font-bold">CRAWLING-SAAS</h1>
              <nav className="flex gap-4 text-sm">
                <a className="hover:underline" href="/">Dashboard</a>
                <a className="hover:underline" href="/integrations">API 등록</a>
              </nav>
            </header>
            <div className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800">
              개인 PC 전용 · 민감정보(토큰)는 <b>로컬 저장 우선</b>입니다. 노출/백업에 주의하세요.
            </div>
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}