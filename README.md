# Story2D AI Studio

Aplikasi web untuk menyusun naskah menjadi storyboard animasi 2D.

## Status
Versi awal (0.1.0): fondasi frontend dan alur storyboard lokal.

### Fitur yang tersedia
- Editor judul dan naskah cerita.
- Pemecahan naskah menjadi adegan storyboard.
- Perpustakaan karakter sederhana.
- Pengeditan deskripsi, dialog, dan durasi adegan.
- Preview suara dialog menggunakan fitur text-to-speech browser (jika didukung).
- Penyimpanan otomatis di browser dan ekspor cadangan proyek JSON.
- Tampilan responsif untuk desktop dan ponsel.

### Belum tersedia
Pembuatan gambar AI, animasi AI sungguhan, sinkronisasi cloud, rendering MP4, dan integrasi penyedia AI masih memerlukan backend serta konfigurasi layanan/API. Preview storyboard saat ini adalah mockup visual, bukan hasil generasi video AI.

## Menjalankan secara lokal
Memerlukan Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

Jangan pernah menyimpan API key di frontend atau repository publik.
