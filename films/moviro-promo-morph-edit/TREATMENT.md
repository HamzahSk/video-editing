# TREATMENT — MoviRo Promo (Morph Edit)

- **Format:** 9:16 (1080×1920), 32.0 detik (`DUR = 32`), 120 BPM (1 beat = 0.5 s).
- **Style Lemo-Opuscar:** `desktop-flythrough` (kamera satu *take* di atas meja kayu, perangkat sebagai objek 3D fisik dengan ketebalan & bayangan, UI dicetak tajam di atas kanvas beresolusi tinggi, elemen & teks besar 3D menonjol keluar dari bidang layar).
- **Bahasa:** Bahasa Indonesia (sesuai UI aplikasi MoviRo dan storyboard).

## 1. Tiga Kandidat Struktur

1. **Kandidat A — Linear Desk-to-UI-to-Desk One-Take (Dipilih):**
   Mulai dari sudut meja kayu sore hari bersama kucing tidur & HP mati → notifikasi menyala & kartu notifikasi membesar menembus layar → tur 3D melintasi Home, Jelajah, Cari, Detail, hingga Player landscape → kamera mundur kembali ke sudut meja yang persis sama saat kucing duduk menatap layar + logo MoviRo.
   - *Alasan dipilih:* Paling setia pada storyboard 8 scene, memanfaatkan transisi morph kontinu tanpa potongan, dan *drop* musik di `t = 7.0 s` jatuh tepat saat kamera menembus layar ke Home.
2. **Kandidat B — Split Desk Cards:**
   Semua layar (Home, Cari, Detail, Player) diletakkan berjajar sebagai kartu terpisah di atas meja dan kamera melompat antar kartu.
   - *Alasan ditolak:* Mengurangi sensasi "masuk ke dalam HP" dan transisi morph antar-layar yang diminta storyboard.
3. **Kandidat C — Dark Void UI Flythrough:**
   Menghilangkan meja kayu dan langsung memulai dari ruang gelap 3D.
   - *Alasan ditolak:* Kehilangan kehangatan adegan kucing di meja kayu (Scene 1, 2, dan 8).

## 2. Palet Warna & Tipografi

- **Meja & Lingkungan:** Kayu ek hangat (`#c89d74`), cahaya matahari sore rendah dari kiri belakang (`#ffdcb4`), bayangan lembut kebiruan (`#9ab0c2`).
- **UI MoviRo:**
  - Latar mint terang: `#eef5f0`
  - Permukaan kartu/chip: `#e1ebe4` & `#ffffff`
  - Aksen hijau tua MoviRo: `#0d6e52` (highlight `#14916d`)
  - Teks utama: `#111a16`, teks sekunder: `#55665d`
  - Bintang rating: `#f4b942`
  - Player gelap: `#0a0d0c`
- **Tipografi:** Sans-serif tebal modern (system/fallback aman di Linux CI + font web/kanvas yang konsisten) untuk judul besar 3D & label UI, tanpa status bar HP.

## 3. Konten Fiktif & Kepatuhan Produksi

- Semua judul berhak cipta dari screenshot diganti judul fiktif:
  - *Kota Awan* (Pilihan Utama), *Lentera Senja* (Lanjut menonton · 11% ditonton · 2026 · Animasi · ★ 8.9), *Ekspedisi Orbit*, *Jejak Bintang*, *Penjaga Samudra*.
- Nama penyedia sumber (`TorrentsV1`, `NetNaijaBox`, `play4u`, `youtube`) dan layar loading `"Memeriksa sumber terpilih..."` dihilangkan. Tab sumber diganti kategori bersih: `Semua`, `Pilihan`, `Serial`, `Film`.
- Video di dalam Player (Scene 7) menampilkan animasi prosedural bertema *Big Buck Bunny* (kredit CC BY 3.0 Blender Foundation dicantumkan di `README.md` dan kredit kecil di sudut player).

## 4. Peta Waktu & Beat (120 BPM)

| Scene | Waktu | Beat | Aksi & Kamera | Teks 3D |
|---|---|---|---|---|
| 1. Kucing tidur | `0.0–4.0s` | 0–8 | Push-in pelan di meja kayu sore, kucing bernapas halus, HP mati | — |
| 2. Notifikasi | `4.0–7.0s` | 8–14 | Layar HP menyala, kartu notifikasi pop `"MoviRo: Gabut? Nonton yuk 🍿"`, telinga kucing bergerak & mata terbuka, kartu membesar | — |
| 3. Masuk Home | `7.0–11.0s` | 14–22 | **Drop @ 7.0s:** kamera menembus layar! Header turun, kartu *Kota Awan* berputar 3D, glide turun melewati carousel dots | `"Mau nonton apa?"` |
| 4. Jelajah | `11.0–15.0s` | 22–30 | Chip `"Semua"` klik, kartu *Lentera Senja* maju, baris `"Trending sekarang"` geser, poster melipat jadi tombol cari | `"Lanjut dari yang kemarin."` |
| 5. Cari | `15.0–19.0s` | 30–38 | Tombol cari melebar jadi kolom, ketik `"Lentera Senja"` per ketukan, hasil bertumpuk masuk, hasil teratas membesar ke Detail | `"Cari, ketemu."` |
| 6. Detail | `19.0–23.0s` | 38–46 | Judul, rating `★ 8.9`, chip genre pop berurutan, grid episode `1–18` naik seperti gelombang (Ep. 9 aktif), tombol `"Tonton sekarang"` ditekan & melebar | `"Pilih episodenya."` |
| 7. Putar | `23.0–28.0s` | 46–56 | Viewport/HP berotasi ke landscape! Animasi *Big Buck Bunny* berputar; tombol `Ep. Selanjutnya`, `Subtitle`, `HQ`, `Download` disorot berurutan; kamera mundur ke meja | `"Tinggal play. Bisa disimpan juga."` |
| 8. Penutup | `28.0–32.0s` | 56–64 | Sudut kamera kembali sama dengan Scene 1–2. Kucing duduk tegak menatap layar HP. Logo MoviRo & teks mendarat di atas | `"MoviRo. Nonton, yuk."` |
