import type { Metadata } from "next";
import { Lilita_One, Roboto } from "next/font/google";
import "./globals.css";

const lilitaOne = Lilita_One({
  variable: "--font-lilita-one",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PlayFit - Movimente-se, aprenda, conquiste!",
  description: "Conectando alunos e professores através do movimento. Sua plataforma de fitness educacional.",
  keywords: "fitness, educação, esportes, alunos, professores, movimento",
  authors: [{ name: "PlayFit Team" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${lilitaOne.variable} ${roboto.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
