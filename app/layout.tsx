import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Toko Mitra Utama Ternate | Toko Bahan Bangunan Mangga Dua",
  description:
    "Toko Mitra Utama, toko bahan bangunan lengkap di Jln Raya Mangga Dua Ternate (depan Kantor Taspen), Maluku Utara. Semen, pasir, besi, cat, pipa, atap, hingga alat listrik. Order & tanya stok via WhatsApp.",
  keywords: [
    "toko bangunan Ternate",
    "toko bahan bangunan Maluku Utara",
    "material bangunan Ternate",
    "Mitra Utama Ternate",
    "toko material Mangga Dua",
  ],
  openGraph: {
    title: "Toko Mitra Utama Ternate",
    description:
      "Toko bahan bangunan lengkap di Mangga Dua Ternate, Maluku Utara. Order & tanya stok via WhatsApp.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-krem text-arang">{children}</body>
    </html>
  );
}
