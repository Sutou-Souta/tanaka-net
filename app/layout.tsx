import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "たなかネット｜柏たなかの農あるまちづくり",
  description: "千葉県柏市柏たなか地区の「農あるまちづくり」活動を紹介するサイトです。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900" style={{ fontSize: '16px' }}>
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="bg-green-800 text-green-100 text-sm text-center py-5 mt-8">
            <p>🌿 たなかネット ｜ 柏たなかの農あるまちづくり</p>
            <p className="mt-1 text-green-300">© 2024 たなかネット</p>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
