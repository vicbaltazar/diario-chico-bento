import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { PixelDivider } from "@/components/pixel-decor";

export const metadata: Metadata = {
  title: "Diário do Chico Bento",
  description: "Histórias, fotos e aventuras do Chico Bento.",
  icons: {
    icon: "/stamps/cat2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[var(--creme)] text-[var(--texto)] antialiased">
        <Header />
        {children}

        <div className="mx-auto max-w-4xl px-6">
          <PixelDivider
            src="/dividers/iloveyou.gif"
            alt="I love you"
            pixelated
          />
        </div>

        <Footer />
      </body>
    </html>
  );
}