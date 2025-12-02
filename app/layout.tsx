import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chain-of-Thought Playground",
  description: "Compare respostas diretas e respostas com raciocínio passo a passo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}


