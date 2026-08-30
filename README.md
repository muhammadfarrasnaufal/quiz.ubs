# 🎓 Quiz Calon Mahasiswa Baru — Universitas Bani Saleh (UBS)

Website kuis gamifikasi interaktif untuk pengenalan kampus PMB (Penerimaan Mahasiswa Baru) **Universitas Bani Saleh (UBS) Bekasi**. Dilengkapi dengan 30 pertanyaan menarik, 6 tingkatan level, analisis profil karakter mahasiswa (*Student Archetype Engine*), sound effects arcade (Web Audio API), generator sertifikat digital, serta desain responsif modern untuk Desktop dan Smartphone.

---

## ✨ Fitur Unggulan

- 🎮 **30 Soal Melintasi 6 Level Interaktif**:
  - **Level 1 — Pemanasan**: Icebreaker & kesiapan awal kuliah.
  - **Level 2 — UBS Knowledge**: Fakta kampus, fakultas & prodi unggulan UBS Bekasi.
  - **Level 3 — Gen Z Moment**: Situasi nyata dan meme relatable dunia perkuliahan.
  - **Level 4 — Mahasiswa Readiness**: Survival skill, tugas kelompok & kepemimpinan.
  - **Level 5 — Future Student**: Inovasi teknologi, visi karier & networking.
  - **Level Maestro — The Final Boss**: Ujian kecepatan refleks (*Speed Challenge Countdown Timer*).
- 🏆 **Student Archetype Engine (Hasil Profil & Radar Kemampuan)**:
  - 👑 *The Maestro All-Rounder*
  - ⚡ *The Tech Visionary & Problem Solver*
  - 🎯 *The Clutch Deadliner Pro*
  - 🤝 *The Campus Influencer & Connector*
  - 🧠 *The Strategic UBS Scholar*
- 📜 **Generator Sertifikat Canvas (Hi-DPI PNG)**: Menghasilkan kartu badge dan sertifikat resmi bergambar logo UBS yang dapat langsung diunduh atau dibagikan ke media sosial / WhatsApp.
- 📱 **Mode Responsif Lengkap (Desktop + Mobile + Simulator)**:
  - Desain *fluid & touch-optimized* untuk semua ukuran smartphone & monitor PC.
  - Tombol **`📱` / `💻`** di header bar untuk simulasi frame smartphone langsung di layar desktop.
- 🔊 **Web Audio Synthesizer**: Efek suara interaktif tanpa perlu aset audio eksternal.
- 🎊 **Confetti Physics & Dynamic Ambient Lighting**: Efek visual glassmorphism modern berlatar dark neon.

---

## 📁 Struktur File

```
quizubs/
├── index.html       # Struktur HTML utama & meta tag SEO / OpenGraph
├── style.css        # Desain Glassmorphism, Theme Variables & Media Queries Responsif
├── app.js           # Controller logika game, state management, timer & generator canvas
├── questions.js     # Dataset 30 soal, 6 level, opsi reaksi & profil archetype
├── audio.js         # Web Audio API Sound Synthesizer Engine
├── server.js        # Node.js local web server
├── validate.js      # Script audit diagnostik integritas sistem
├── logo.png         # Logo resmi Universitas Bani Saleh
├── favicon.png      # Favicon tab browser
└── README.md        # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan Secara Lokal

### Menggunakan Node.js:
1. Jalankan server lokal:
   ```bash
   node server.js
   ```
2. Buka browser pada alamat:
   ```
   http://localhost:3000
   ```

### Tanpa Server (Direct File):
Cukup buka file `index.html` langsung di browser favorit Anda.

---

## 🏛️ Informasi Kampus
- **Website Resmi UBS**: [ubs.ac.id](https://ubs.ac.id)
- **Portal PMB UBS**: [pmb.ubs.ac.id](https://pmb.ubs.ac.id)
- **Lokasi Kampus**: Kota Bekasi, Jawa Barat
