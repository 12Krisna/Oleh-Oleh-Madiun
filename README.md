# Oleh-Oleh Madiun — UI/UX Case Study Portfolio

Website portofolio studi kasus desain UI/UX **Toko Oleh-Oleh Madiun** (Katalog Digital Oleh-Oleh Khas Madiun — Kelompok 4) yang dibangun dengan Next.js 16 (Turbopack) dan TypeScript.

## Fitur Utama

- **Struktur Design Thinking Lengkap:** Mencakup *Hero*, *Overview*, 1. *Empathize*, 2. *Define*, 3. *Ideate*, 4. *Prototype*, 5. *Test*, dan *Creator Footer*.
- **Embed Interaktif Figma:** Menampilkan prototipe dan desain Figma langsung di halaman web melalui komponen `FigmaEmbedFrame`.
- **Aset Visual Toko Lokal Madiun:** Menampilkan katalog dan logo toko khas Madiun seperti Bluder Cokro, Brem Suling Gading, dan Pecel Mbak Naning.
- **Konfigurasi Konten Terpusat:** Seluruh teks, data studi kasus, dan tautan Figma dikelola di satu file melalui `src/data/caseStudy.ts`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Setelah berjalan, buka `http://localhost:3000` (atau port yang ditampilkan di terminal) pada browser.

## Deploy ke Vercel

1. Pastikan seluruh perubahan sudah di-push ke repositori GitHub (`main`).
2. Buka [vercel.com/new](https://vercel.com/new) dan pilih repositori `Oleh-Oleh-Madiun`.
3. Biarkan pengaturan default (*Framework Preset*: Next.js, *Build Command*: `npm run build`), lalu klik **Deploy**.