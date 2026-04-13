import type { Metadata } from "next";
import "./globals.css";
import SideNav from "@/components/ui/SideNav";
import Background from "@/components/ui/Background";
import { personal } from "@/lib/data";

export const metadata: Metadata = {
  title: `${personal.name} — ${personal.title}`,
  description: personal.subtitle,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <Background />
        <SideNav />
        <main className="main-content">{children}</main>
      </body>
    </html>
  );
}
