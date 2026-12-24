# Story2D AI Studio

Studio web untuk menyusun naskah, karakter, storyboard, audio, dan video animasi 2D lokal.

## 0.9.0
- Added per-layer rig calibration: position, dimensions, pivot coordinates and rotation.
- Added dedicated A/I/U/E/O mouth-layer slots with automatic viseme selection when those assets are supplied.
- Rig calibration settings are stored in the project and JSON backups.

## 0.8.9
- Added layered character rig uploads for head, torso, arms, legs, optional eyes and mouth.
- Added independent procedural limb/head movement for complete layered rigs; existing single-image and vector characters remain supported.

## 0.8.8 — Kontrol tata letak karakter per adegan

### Fitur
- Editor naskah dan pemecahan otomatis menjadi adegan.
- Pengelolaan storyboard: pindahkan adegan naik/turun dan duplikasikan adegan lengkap dengan ID baru untuk dialog.
- Deteksi format dialog bernama seperti `Budi: Halo!` jika nama cocok dengan karakter.
- Pustaka karakter dengan kategori suara, bahasa, variasi voice browser, pitch, dan kecepatan.
- Ekspresi wajah karakter vektor: netral, senang, sedih, marah, dan terkejut.
- Gerakan per adegan: diam, berjalan, berlari, melambaikan tangan, menunjuk, dan berbicara.
- Transisi fade masuk atau cut.
- Dialog multi-pembicara dengan durasi dialog yang dapat diatur.
- Rekam suara langsung dari mikrofon atau unggah audio per baris dialog; tambahkan efek suara per adegan dan musik latar dengan pengaturan volume.
- Preview visual dan audio sebelum ekspor.
- Checklist pemeriksaan sebelum render untuk storyboard, karakter, deskripsi adegan, dan kelengkapan audio dialog.
- Ekspor video WebM atau MP4 jika didukung browser, dengan opsi HD 720p / Full HD 1080p dan 24 / 30 / 60 FPS.
- Audio yang diunggah dicampur ke stream video melalui Web Audio API dan MediaRecorder.
- Banyak proyek dengan autosave IndexedDB, daftar proyek, buka proyek, dan hapus proyek.
- Impor dan ekspor cadangan JSON, PWA, serta wrapper Android Capacitor.

### Batasan penting
- Text-to-speech browser dapat dipakai untuk preview, tetapi suara TTS browser tidak otomatis masuk ke video ekspor. Agar dialog terdengar pada video final, unggah berkas audio pada setiap baris dialog.
- Audio yang diunggah, musik, dan efek suara memerlukan dukungan Web Audio API dan MediaRecorder pada browser.
- Sinkronisasi mulut A/I/U/E/O menggunakan urutan huruf, bobot vokal, jeda spasi, dan tanda baca untuk timing yang lebih alami; tetap merupakan perkiraan berbasis teks, bukan analisis fonem atau waveform audio.
- Gambar referensi karakter ditampilkan sebagai gambar, bukan rig karakter yang dapat dianimasikan per sendi.
- Gerakan karakter vektor merupakan animasi prosedural sederhana, bukan animasi AI generatif.
- Generator gambar AI, generator video AI, sinkronisasi cloud, dan layanan TTS server belum diintegrasikan.
- Build Android menjalankan Gradle dengan jumlah worker terbatas dan hingga empat percobaan ulang untuk mengurangi kegagalan sementara akibat pembatasan unduhan dependensi. Hasil build tetap perlu diuji pada perangkat Android nyata sebelum dianggap siap rilis.

## Menjalankan secara lokal

Memerlukan Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

## Build web

```bash
npm run build
```

Jangan menyimpan API key di frontend atau repository publik.

### Peningkatan karakter 0.8.4
- Gerakan tubuh idle dengan napas dan sway halus.
- Animasi berjalan/berlari dengan ayunan kaki dan lengan yang lebih terkoordinasi.
- Kepala bergerak independen, kedipan mata lebih alami, dan arah pandangan berubah halus.
- Ekspresi senang, sedih, marah, dan terkejut diperjelas.
- Gerakan tangan untuk wave/point/talk lebih terartikulasi.
- Catatan: karakter dari gambar referensi masih berupa sprite 2D, belum menjadi model ber-rig.


### Peningkatan gerak karakter 0.8.5
- Gerakan mikro saat berbicara: kepala mengangguk halus dan lengan memberi aksen gestur.
- Gerakan idle lebih hidup dengan variasi kecil pada tangan dan postur.
- Kedipan mata memiliki variasi kedipan ganda yang lebih natural.
- Postur tubuh memberi aksen ringan sesuai ekspresi senang, sedih, atau marah.
- Catatan: animasi ini berlaku pada karakter vektor; gambar referensi tetap berupa sprite tanpa rig sendi.


### Interaksi karakter 0.8.8
- Karakter yang sedang berbicara kini menggunakan gestur berbicara secara otomatis.
- Karakter lain mengarahkan pandangan ke pembicara dan memberi reaksi mendengarkan yang halus.
- Gerak kepala dan respons pendengar dibuat berbeda per karakter agar percakapan terasa kurang kaku.
- Reaksi ini diterapkan pada karakter vektor; gambar referensi masih berupa sprite dan belum memiliki rig wajah/tubuh.


## 0.8.8 — Gerakan dan ekspresi per karakter
- Atur gerakan khusus dan ekspresi setiap tokoh pada setiap adegan.
- Pengaturan karakter tetap tersimpan saat proyek disimpan, adegan disalin, dan cadangan diimpor.
- Pengaturan per karakter dapat dikembalikan ke nilai bawaan tanpa mengubah karakter di adegan lain.
