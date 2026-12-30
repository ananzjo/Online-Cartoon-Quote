import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { LocaleShell } from "@/components/providers/LocaleShell";
import "./globals.css";

const packora = IBM_Plex_Sans_Arabic({
  variable: "--font-packora",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "MSP | Modern Style Pack",
    template: "%s",
  },
  description:
    "Design made-to-measure cartons, preview them in 3D, and request a quote. الطراز الحديث للتعبئة و التغليف لتصميم علب الكرتون وطلب عرض السعر.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH}/logo.svg` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${packora.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={<div className="min-h-full" />}>
          <LocaleShell>
            <Suspense fallback={<div className="h-16 border-b border-[var(--line)]" />}>
              <Header />
            </Suspense>
            <main id="content" className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppFab />
          </LocaleShell>
        </Suspense>
      </body>
    </html>
  );
}
