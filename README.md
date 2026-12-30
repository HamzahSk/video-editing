# video-editing 🎬

Repo project motion graphics dan video editing gaya After Effects punya Aza:
kinetic typography, transisi kamera smooth, efek glow/waves, sampai film
pendek yang seluruhnya dibuat pakai kode.

## Cara kerja

- Scene dibangun pakai Three.js / HTML+JS, deterministik per frame
  (`renderAt(t)` / `seek(t)`), jadi frame yang sama selalu menghasilkan
  gambar yang sama.
- Render di **GitHub CI**, bukan di laptop. Test dulu di **12 fps** biar
  cepat dan hemat, final **30 fps** hanya setelah hasilnya disetujui.
- Kamera bergerak smooth tanpa efek potongan; elemen yang belum waktunya
  muncul tidak dimunculkan; komposisi tidak bertabrakan/bertumpuk.
- Sebelum meniru video referensi, analisis dulu per frame
  (3 frame per detik) supaya mekanik geraknya ketahuan, bukan cuma
  tampilan permukaannya.
- Kerja lewat branch + PR draft, tidak langsung merge ke `main`
  tanpa persetujuan Aza.

## Struktur folder

```
films/        # satu folder per film/video (scene, render script, README)
references/   # analisis video referensi (catatan per frame, storyboard)
```

## Skill yang dipakai

- **lemo-opuscar** — film pendek full-code dalam gaya library
  Lemo-Opuscar (impasto, watercolor, ukiyo-e, satellite briefing,
  exploded teardown, dll). Library-nya diunduh saat skill dipakai.
- **iart motion-skills** — motion art direction, animation principles,
  kinetic typography, explainer video, dan kawan-kawan.
- **dolly3d** — kamera rail CatmullRom satu dunia kontinu, renderAt(t)
  deterministik, choreography, audio sync, visual QA.
- **GSAP skills** — easing dan timeline resmi GreenSock.
- **free-sound-effects** — 500 suara CC0 (whoosh, pop, shutter, dll),
  puncak suara (`hit`) ditaruh tepat di momen visual.

## Aturan audio

Audio berlisensi (lagu referensi, BGM kiriman, dll) **tidak dicommit**
ke repo ini. Render di GitHub CI selalu silent; audio dimux lokal
setelah artifact render diunduh. SFX dari library CC0 boleh dipakai,
file yang dipilih saja yang diunduh.
