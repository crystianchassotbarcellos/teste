import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexo CRM | Gestão imobiliária",
  description: "CRM inteligente para gestão de leads e oportunidades imobiliárias.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
