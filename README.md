# Katalog Produk — Warung Makan Nusantara

Aplikasi web sederhana bertema UMKM (Warung Makan) menggunakan **Next.js (App Router)** dan **PostgreSQL** untuk tugas mata kuliah Cloud Computing (PaaS Vercel).

- **Nama:** Ardiansyah
- **NIM:** 241011700904

## Fitur
- Halaman katalog produk UMKM (`/`) dengan formulir tambah produk dan daftar menu dari database PostgreSQL.
- Endpoint pengecekan kesehatan aplikasi dan database (`/health`).
- Kredensial database dikelola melalui *environment variable* (`DATABASE_URL` atau `POSTGRES_URL`).

## Menjalankan Secara Lokal
1. Pasang dependensi: `npm install`
2. Salin `.env.example` menjadi `.env.local` dan isi `DATABASE_URL` dari dashboard Vercel / Neon / Supabase.
3. Jalankan server pengembangan: `npm run dev`
# warung-makan
