import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Katalog Produk — Warung Makan Nusantara",
  description:
    "Katalog menu UMKM Warung Makan Nusantara — Tugas Cloud Computing PaaS Vercel oleh Ardiansyah (241011700904).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
