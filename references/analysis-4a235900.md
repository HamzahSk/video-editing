# Analisis Referensi Video & Backsound

## 1. Video Referensi (`4a23590080a260a1a9473f0800416ba3_1798544162478.mp4`)

- **Gaya utama:** Satu *take* kamera virtual 3D tanpa potongan (*continuous camera*).
- **Mekanik gerak:**
  - Kamera melakukan *push-in* halus, lalu *whip pan* cepat dengan *roll* (kemiringan 3D ±8°–15°) dan *motion blur* saat berpindah antar titik fokus.
  - Transisi menembus layar HP (*zoom-through*): objek UI tidak sekadar 2D datar, melainkan memiliki kedalaman Z (*parallax* antar layer: header, kartu, chip, tombol) dan teks besar 3D yang melayang di depan/di atas UI.
  - Morfologi elemen: kartu/tombol melebar menjadi kolom input (ketikan muncul per huruf mengikuti beat), kartu bertumpuk masuk berurutan, dan kamera mundur kembali ke permukaan fisik di akhir.
- **Aturan adaptasi untuk MoviRo:**
  - Pakai tata bahasa kamera & kedalaman 3D-nya, tetapi dengan palet warna MoviRo (mint terang `#eef5f0`, hijau tua `#0d6e52`, player gelap `#0a0d0c`) dan tanpa watermark/konten video referensi.

## 2. Analisis Backsound (`Business Background Music • Corporate BGM for Ads, Presentations, and Promo`)

- **Durasi total:** ~2:40 (160 detik)
- **Tempo:** ~120 BPM (1 beat = 0.50 detik, 1 bar = 2.00 detik, 1/16 = 0.125 detik)
- **Struktur lagu:**
  - `0:00–0:08`: Intro arpeggio ringan
  - `0:08–0:40`: Groove utama masuk (kick, bass, clap, chord)
  - `0:40–0:56`: Breakdown & riser build-up (`0:54–0:56` sweep naik)
  - `0:56–1:28`: Chorus penuh (kick punchy, synth cerah, energi tinggi)
  - `1:28–2:32`: Verse 2 & Chorus akhir
- **Potongan terbaik untuk storyboard 32 detik (`0:49.0 – 1:21.0`):**
  - `t = 0.0–4.0s` (`BGM 0:49–0:53`): Breakdown tenang — cocok untuk **Scene 1 (Kucing tidur)**.
  - `t = 4.0–7.0s` (`BGM 0:53–0:56`): Riser build-up — cocok untuk **Scene 2 (Notifikasi & telinga kucing bergerak)**.
  - **`t = 7.0s` (`BGM 0:56.0`)**: **BASS DROP / CHORUS PENUH** — jatuh tepat di **Scene 3 (Masuk Home)** saat kamera menembus layar!
  - `t = 7.0–31.0s` (`BGM 0:56–1:20`): Chorus 120 BPM stabil untuk Scene 3–8 (setiap aksi UI & teks besar dikunci ke grid 0.5s / 0.25s).
  - `t = 31.0–32.0s` (`BGM 1:20–1:21`): Tail / fade-out singkat di logo hit penutup.
