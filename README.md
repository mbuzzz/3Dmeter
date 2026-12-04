# MetroCraft 3D — Game Simulasi Alat Ukur Teknik

Game edukasi metrologi 3D gaya Roblox untuk siswa SMK. Jelajahi bengkel 3D, kumpulkan gear, dan taklukkan 6 level simulasi alat ukur teknik:

1. **Jangka Sorong** — ketelitian 0,05 mm
2. **Mikrometer Sekrup** — ketelitian 0,01 mm
3. **Dial Gauge** — ketelitian 0,01 mm
4. **Dial Indicator** — runout / penyimpangan
5. **Multimeter / AVO Meter** — tegangan, arus, resistansi
6. **Manifold Gauge AC** — tekanan refrigeran

Setiap level berisi 10 soal simulasi dengan gambar alat yang digambar presisi (canvas 2D), 3 nyawa, sistem XP, peringkat, bintang, dan streak bonus.

## Fitur (v2)

- **Dunia 3D yang hidup** — awan bergerak, burung terbang, matahari, debu melayang, 2 NPC pekerja (Budi & Sari) yang berjalan keliling bengkel, beacon cahaya di atas stasiun yang terbuka, partikel ledakan saat mengambil gear / mendarat, guncang kamera saat lompat keras, napas idle karakter, dan suara langkah kaki.
- **Musik latar** — loop ceria (melodi pentatonik + bass + dengung bengkel) via Tone.js, bisa dimatikan (tombol 🎵 / tombol `M`).
- **Dubbing suara pemandu** — Web Speech API Bahasa Indonesia: sapaan awal, nama stasiun saat didekati, bacaan soal (tombol 🔊 Baca Soal), umpan balik benar/salah, dan pengumuman hasil level. Bisa dimatikan di Pengaturan.
- **Sound effect lengkap** — lompat, langkah, mendarat, ambil gear, klik, benar, salah, menang, buka level, bintang, level-up.
- **Progres tersimpan otomatis** — nama, kelas, warna seragam, XP, gear, bintang, level terbuka, waktu terbaik, dan preferensi audio tersimpan di `localStorage` dan dimuat lagi saat kembali.
- **Jeda (Esc / tombol ⏸️), Pengaturan (volume musik & SFX, suara), splash intro level, timer + streak, konfeti kemenangan, dan loading screen.**
- **Sepenuhnya self-contained** — Three.js, Tone.js, Tailwind, dan font (Fredoka/Inter/JetBrains Mono) sudah di-vendor lokal di `vendor/` dan `fonts/`. Tidak butuh CDN saat dimainkan.
- **Auto-landscape di HP** — begitu masuk game di perangkat sentuh, layar dikunci ke landscape (fullscreen + Screen Orientation API); kalau HP masih tegak, muncul overlay anjuran "Putar HP kamu". Di iPhone (Safari tidak mendukung kunci orientasi) overlay yang sama yang tampil.
- **Dubbing ElevenLabs (suara Rijki)** — sapaan, nama stasiun, intro level, jawaban benar/salah, menang/kalah memakai klip MP3 ElevenLabs di `audio/` (suara Rijki, professional, Bahasa Indonesia). Hanya baris tetap yang disuarakan — game TIDAK membacakan soal (teks soal & penjelasan cukup tampil di layar). Bila sebuah klip belum ada, game otomatis jatuh ke suara browser (Web Speech) dengan teks yang sama. Catatan: suara Mbuz (clone) TIDAK bisa dipakai — ElevenLabs memblokir instant-clone di paket saat ini ("Instantly cloned voices are not available on your current plan").
- **Ikon asli (Lucide, bukan emoji)** — semua ikon UI memakai SVG Lucide v0.469.0 (ISC) yang di-vendor di `icons/` dan dirangkai jadi satu sprite `<symbol>` di dalam `index.html` (`iconSvg()` / `iconFillSvg()` / `heartsHtml()` / `starsHtml()`). Tidak ada emoji tersisa di UI; di kanvas, penanda Min/Max digambar sebagai titik warna, bukan emoji.

## Cara main

- **PC:** WASD jalan, Spasi lompat, E buka simulasi alat, drag mouse putar kamera, Esc jeda, M musik on/off.
- **Mobile:** joystick virtual + tombol aksi & lompat (pilih Mode Mobile di layar awal).

## Deploy ke Vercel

Repo ini situs statis — tanpa build step.

1. Buka [vercel.com/new](https://vercel.com/new) → **Import** repo `mbuzzz/3Dmeter`.
2. Framework Preset: **Other**. Biarkan semua pengaturan default.
3. **Deploy**. Game langsung bisa dimainkan di URL `https://3-dmeter.vercel.app` (atau domain yang Vercel berikan).

Atau via CLI: `vercel --prod` di folder repo ini.

## Jalankan lokal

Buka `index.html` langsung di browser, atau sajikan lewat server statis apa pun:

```bash
python3 -m http.server
# lalu buka http://localhost:8000
```

## Struktur

```
index.html          # game lengkap (satu file)
vendor/             # three.min.js (r128), Tone.js (14.8.49), tailwind.js
fonts/              # Fredoka, Inter, JetBrains Mono (woff2, latin) + fonts.css
```

Dibuat dengan Three.js + Tone.js + Tailwind. Untuk siswa SMK — belajar mengukur sambil main.
