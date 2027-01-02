# PLAN — "her" lyric typography + motion graphics

Status: **plan, menunggu persetujuan Aza. Belum coding scene, belum render, belum commit.**
Audio: "her" feat. Annika Wells, kiriman Aza, 167,59 dtk (2:47), MP3 320 kbps.
Audio **tidak dicommit** ke GitHub — render CI silent, mux lokal di VM.
Skill: `morph-motion-hyperframes` (satu kamera kontinu, adegan baru ada di dalam
adegan lama, teks kinetik mendarat di beat, frame terakhir = frame pertama).
SFX dari library gratis CC0 `free-sound-effects`, **bukan** SFX sintesis bawaan skill.

## 1. Analisis audio (terukur 2027-01-01, ffmpeg + numpy/scipy)

- **BPM ±144,1** (half-time 72,1). Periode beat 0,416 dtk, 1 bar 4/4 = 1,67 dtk,
  fase beat ≈ 0,05 dtk. Di 30 fps: ±12,5 frame/beat — kata hero mendarat tiap
  2–4 beat, gerak morph 0,3–0,6 dtk sesuai aturan skill.
- **Loudness asli −10,6 LUFS, true peak +0,2 dBFS** (keras khas master TikTok).
  Saat mux diturunkan ke ±−14 LUFS, true peak di bawah −1 dBFS.
- **Struktur lagu** (dari kurva energi RMS + novelty; batas bagian ±0,5 dtk):

  | Waktu | Bagian | Energi | Catatan |
  |---|---|---|---|
  | 0:00–0:33 | Intro + verse 1 + pre-chorus | pelan (−12 s/d −20 dB) | "Hold me close…" → "Fell in love…" → "Till I found her" |
  | 0:33–0:40 | Breakdown/build | sangat pelan (−20 s/d −23 dB), naik di 0:38,5 | ruang napas sebelum drop |
  | **0:40–1:00** | **Chorus/drop 1** | keras (−7 dB) | "Without her I'm a mess…" |
  | 1:00–1:27 | Verse 2 | sedang (−9 s/d −12 dB) | "Found me lonely, lost and lonely…" |
  | 1:27–1:53 | Pre-chorus 2 | sedang-pelan (−11 s/d −15 dB) | "Till I found her running through the wild…" |
  | 1:53–2:00 | Breakdown/build 2 | sangat pelan, naik di 1:58,5 | cermin breakdown pertama |
  | **2:00–2:33** | **Chorus final (lebih panjang)** | keras (−7 dB) | chorus + pengulangan "Hold me close…" |
  | 2:33–2:43 | Outro | fade turun | ekor lagu sampai ±2:43, sisa file hening |

- Onset kuat pertama di drop: 0:40,0 dan 2:00,0 persis di grid beat — dua titik
  morph terbesar video ditaruh di sana.
- Timestamp per baris lirik di beat sheet bawah adalah **perkiraan** dari struktur
  + urutan transkrip; saat build diverifikasi ulang dari onset vokal per baris
  sebelum kunci timing. Transkrip auto ada salah dengar; yang dipakai di plan
  sudah dibetulkan dari konteks ("drown in your eyes", "dead inside",
  "giving up slowly", "I met a girl who just put up a wall…"), baris ragu
  ditandai *(cek)*.

## 2. Konsep visual

**Satu kalimat:** dunia kertas krem yang sepi dan pudar perlahan menemukan
warnanya — kamera one-take menembus polaroid kosong, lubang huruf, dinding
kertas yang retak, sampai ladang bunga — setiap kali kata **HER** muncul,
warna masuk; setiap "without her", warna ditarik keluar lagi.

- **Palet:** kertas krem `#F3E9D7`, tinta navy `#1D2A3A`, merah hati `#C22E3E`
  (hanya untuk HER / alive / aksen cinta), pink lembut `#E8A7B8`, emas matahari
  `#E3A72F`, abu pudar `#9A938A` untuk bagian lonely. Bagian lonely desaturasi,
  chorus penuh warna — kontrasnya yang bercerita.
- **Tipografi:**
  - Display kinetik: Archivo/Inter ExtraBold uppercase, raksasa, mendarat per
    kata di beat (WITHOUT HER / I'M A MESS).
  - Script: Caveat untuk kata emosi (her, alive, lonely) — write-on per huruf.
  - Serif italic: Playfair Display untuk baris naratif kecil (hold me close…).
- **Objek (ilustrasi CSS/SVG original, tanpa foto orang):** polaroid kosong yang
  terisi gambar bunga, hati kertas yang sobek lalu tersambung, peta dengan pin
  dan garis rute putus-putus, dinding kertas retak, bunga kering → bunga mekar,
  bintang/kunang-kunang, mata sebagai kolam (drown in your eyes), kalender/
  jam pasir kecil untuk "till the day that I die". Semua objek datar gaya
  stiker kertas dengan drop shadow lembut, sedikit miring, parallax tipis.
- Aturan Aza tetap berlaku: elemen belum waktunya tidak dimunculkan, komposisi
  tidak bertabrakan, satu fokus per beat, teks diam setelah mendarat.

## 3. Keputusan durasi — dua opsi

### Opsi A (REKOMENDASI): potongan chorus final ±40 detik, 9:16
- **Potong 1:53,3–2:33,3** (tepat 40,0 dtk = 96 beat): breakdown hening →
  build → drop chorus final penuh → selesai tepat sebelum outro.
- Kenapa: ini bagian paling keras dan paling "nempel" lagunya, ada kontras
  hening→drop yang jadi momen morph terbesar, durasi pas TikTok/Reels,
  render CI ringan (test 12 fps cepat, final 30 fps masuk akal), dan loop-nya
  alami: frame akhir chorus penuh warna kembali ke frame awal kertas sepi —
  persis tema "without her".
- Kekurangan: verse (cerita lonely-nya) tidak ikut; tapi lirik chorus sendiri
  sudah memuat "without her I'm a mess… till I found her" + "hold me close",
  jadi arc-nya tetap utuh dalam 40 detik.

### Opsi B: lagu penuh 2:47, 9:16
- Semua bagian divisualkan (beat sheet garis besar di §5), ±3× kerja opsi A,
  render CI jauh lebih lama per iterasi, dan risiko penonton drop di verse
  pelan 0:00–0:33.
- Masuk akal sebagai **fase 2**: scene chorus dari opsi A dipakai ulang,
  tinggal tambah verse/pre-chorus/outro. Jadi opsi A bukan kerja buang.

**Rekomendasi: mulai opsi A.** Kalau hasilnya disukai, lanjut opsi B memakai
scene yang sama.

## 4. Beat sheet opsi A (1:53,3–2:33,3; waktu relatif 0:00 = 1:53,3 lagu)

Waktu baris = perkiraan, diverifikasi saat build. Kamera selalu miring sedikit
(rz 2–8°), berubah arah tiap shot, morph 0,3–0,6 dtk dengan motion blur.

| Waktu | Lirik tampil (hero) | Objek / adegan | Kamera + transisi morph | SFX CC0 |
|---|---|---|---|---|
| 0:00–0:03 | *(hening, tanpa teks)* | Kertas krem sepi, satu polaroid kosong miring, bunga kering | Push-in pelan ke polaroid; dunia abu-pudar | Gesekan kertas sangat pelan |
| 0:03–0:06,7 | *till I found…* (serif kecil, write-on) | Pin peta muncul, garis rute putus-putus menggambar diri ke polaroid | Pan mengikuti garis rute; build musik naik | Tick pensil mengikuti garis; riser CC0 pelan berakhir di drop |
| **0:06,7** | **HER** (script merah raksasa) | **DROP:** polaroid meledak jadi ladang bunga, warna banjir masuk | Tembus polaroid (zoom s 1→5, 1 beat), banjir warna merah-pink | Impact lembut + whoosh; shutter polaroid |
| 0:06,7–0:13,3 | WITHOUT HER / **I'M A MESS** | Hati kertas sobek dua, huruf MESS berantakan lalu rapi | Whip kecil antar kata, tiap kata mendarat di beat | Pop kecil tiap kata hero |
| 0:13,3–0:20 | *nothing about that love made sense* / I'M STRESSED | Tanda tanya & coretan rumus cinta beterbangan, lalu dilingkari | Orbit pelan; lingkaran coretan draw-on di "sense" | Coretan highlighter |
| 0:20–0:26,7 | *till I found* **HER** lagi | Dinding kertas retak, cahaya emas dari retakan, bunga mekar dari retak | Zoom ke retakan → tembus dinding jadi ladang bunga matahari | Retak kertas + whoosh |
| 0:26,7–0:33,3 | HOLD ME CLOSE / *drown in your eyes* | Dua hati kertas mendekat; mata-kolam: riak air di dalam lingkaran iris | Dive ke lubang huruf O di CLOSE → permukaan kolam, riak per beat | Plip air pelan; pop |
| 0:33,3–0:40 | DEAD INSIDE → **I'M ALIVE** | Bintang/kunang-kunang menyala satu-satu, langit navy jadi senja emas | Pull-back naik ke langit; kata ALIVE script emas membesar | Chime bintang sangat pelan; impact akhir lembut |
| 0:40 (=loop) | — | Kamera mundur menembus polaroid, warna ditarik keluar, kembali kertas sepi + polaroid kosong | Key kamera terakhir = key pertama (2 beat) | Whoosh mundur pelan |

## 5. Garis besar opsi B (lagu penuh, kalau lanjut fase 2)

- 0:00–0:13 intro: kertas sepi, "hold me close" serif write-on, mata-kolam.
- 0:13–0:33 verse/pre: polaroid kosong, peta rute, "lonely… slowly" huruf
  melambat, dinding kertas "wall no one could break".
- 0:33–0:40 breakdown: semua warna ditarik, satu pin peta berkedip.
- 0:40–1:00 chorus 1: sama seperti beat sheet opsi A bagian drop.
- 1:00–1:27 verse 2: "found me lonely" — kompas, jalan setapak kertas,
  "one step away from giving up" tepi jurang kertas.
- 1:27–1:53 pre 2: "running through the wild" — ladang rumput kertas,
  hati tersambung dari potongan ("whole one out of the parts", puzzle hati).
- 1:53–2:33: persis opsi A.
- 2:33–2:43 outro: pull-back jauh, semua adegan jadi satu kolase di meja,
  fade ke kertas krem, loop ke frame pertama.

## 6. Alur morph kontinu (tanpa cut)

Polaroid kosong (hening) → garis rute peta menuntun kamera → **tembus polaroid**
jadi ladang bunga saat HER/drop → hati kertas sobek di ladang itu → coretan
rumus di langitnya → **tembus retakan dinding kertas** yang tumbuh dari tanah
ladang → **masuk lubang huruf O** di CLOSE jadi kolam mata → riak kolam jadi
langit berbintang → pull-back menembus polaroid lagi, warna surut, kembali ke
kertas sepi frame pertama. Setiap adegan berikutnya sudah tersembunyi di dalam
objek adegan sebelumnya; tidak ada crossfade antar slide.

## 7. Pipeline produksi

1. Build di repo `HamzahSk/video-editing`, folder `films/her-lyric/`
   (komposisi HyperFrames satu world satu kamera, dari template skill),
   branch baru + PR draft, **tidak merge** tanpa perintah Aza.
2. Verifikasi timing lirik per baris dari onset vokal sebelum kunci beat sheet.
3. Render **GitHub CI silent, test 12 fps** dulu (1080×1920), QC contact sheet
   3 fps dibandingkan beat sheet, kirim ke Aza.
4. Setelah Aza setujui test: render final **30 fps** di CI.
5. Mux lokal di VM: audio potongan 1:53,3–2:33,3 (opsi A) + SFX CC0 terpilih
   (puncak suara dipaskan ke event memakai nilai `hit`, volume rendah di bawah
   vokal), loudness ±−14 LUFS, true peak < −1 dBFS, fade sangat pendek di
   sambungan loop. Audio tidak pernah dicommit.
6. Verifikasi ffprobe (1080×1920, fps, durasi, ada stream audio) + contact
   sheet QC sebelum kirim final.

## 8. Risiko / pertanyaan terbuka

- **Foto subjek:** plan ini full objek/ilustrasi (tanpa wajah orang) — aman
  lisensi dan cocok gaya kertas. Kalau Aza mau ada foto (mis. foto sendiri /
  seseorang) di polaroid, kirim fotonya; polaroid memang disiapkan untuk itu.
- Baris lirik ragu dari transkrip *(cek)* diverifikasi saat build; kalau ada
  baris yang ternyata beda, teks mengikuti audio, bukan transkrip.
- Lagu berlisensi: untuk upload TikTok/Reels, aman bila memakai audio resmi
  dari library platform saat upload; file mux lokal ini untuk preview Aza.
- HyperFrames CLI di CI: perlu workflow render baru di repo video-editing
  (repo masih scaffold); dibuat sekalian saat build, cache package/browser
  seperti pola render kita sebelumnya.
