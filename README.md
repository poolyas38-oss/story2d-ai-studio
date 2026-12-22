# Story2D AI Studio

Aplikasi web untuk menyusun naskah menjadi storyboard animasi 2D.

## Status
Versi 0.5.0: studio cerita, storyboard per adegan, pustaka karakter, renderer animasi, pemulihan proyek JSON, dan dukungan PWA.

### Fitur yang tersedia
- Editor judul dan naskah cerita.
- Pemecahan naskah menjadi adegan storyboard.
- Perpustakaan karakter dengan unggah gambar referensi JPG, PNG, atau WebP (maksimal 8 MB; gambar dioptimalkan untuk penyimpanan lokal).
- Gambar referensi karakter yang sama digunakan kembali saat karakter dirender.
- Pengeditan deskripsi, dialog, dan durasi adegan.
- Preview suara dialog menggunakan fitur text-to-speech browser (jika didukung).
- Penyimpanan otomatis di browser dan ekspor cadangan proyek JSON.
- Tampilan responsif untuk desktop dan ponsel.
- Renderer animasi 2D vektor berbasis Canvas, dengan gerakan karakter sederhana, teks dialog, dan ekspor WebM atau MP4 jika didukung browser.

### Belum tersedia
Generator gambar AI, animasi generatif AI, sinkronisasi cloud, dan integrasi penyedia AI masih belum tersedia. Renderer lokal menghasilkan animasi vektor sederhana dan dapat menampilkan gambar referensi karakter, tetapi belum membuat pose atau gerakan baru dari AI generatif. Audio belum digabungkan ke video hasil ekspor; preview text-to-speech masih diputar terpisah melalui browser.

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


## Versi 0.4.0
- Pilih karakter yang tampil pada setiap adegan.
- Unggah gambar latar khusus untuk setiap adegan (JPG, PNG, WebP; maksimal 8 MB sebelum kompresi).
- Gambar latar dan karakter digunakan oleh pratinjau serta renderer video lokal.
- Gambar disimpan di penyimpanan browser perangkat ini; ekspor proyek JSON untuk cadangan. Renderer tetap berupa animasi 2D sederhana, bukan generator video AI.


## Versi 0.5.0
- Aplikasi mendukung instalasi sebagai Progressive Web App (PWA) pada browser yang kompatibel dan situs HTTPS.
- Service worker menyediakan cache dasar agar kerangka aplikasi dapat dibuka kembali saat offline; fitur tertentu tetap memerlukan browser/API yang sesuai.
- Impor/pemulihan cadangan proyek JSON (maksimal 25 MB).
- Pengaturan gaya dan rasio video ikut tersimpan otomatis.

## Memasang di Android
Buka alamat aplikasi yang sudah di-host melalui Chrome Android, pilih menu browser, lalu pilih **Tambahkan ke layar utama** atau **Install app** jika tersedia. Build GitHub Actions menghasilkan berkas web; ini bukan APK Android native.
