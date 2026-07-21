# Toko Mitra Utama — Landing Page

Landing page Next.js untuk Toko Mitra Utama, toko bahan bangunan di Jln Raya
Mangga Dua Ternate (depan Kantor Taspen), Maluku Utara. Fokus utama: SEO
lokal + CTA WhatsApp langsung.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

## Struktur data

- `data/store.json` — nama toko, alamat, nomor WhatsApp, jam buka, query Maps.
- `data/products.json` — kategori & daftar produk statis.

Edit kedua file JSON ini untuk mengubah konten tanpa menyentuh kode.

## Deploy

Project ini siap deploy ke Vercel (`vercel deploy` atau hubungkan repo GitHub
ke Vercel dashboard). Tidak ada environment variable yang dibutuhkan.
