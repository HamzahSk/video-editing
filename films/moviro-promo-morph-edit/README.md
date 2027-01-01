# MoviRo Promo — Morph Edit

Video promo vertikal **9:16 (1080×1920)** berdurasi **32 detik** untuk aplikasi **MoviRo**, dibangun dengan Three.js dan kontrak halaman **Lemo-Opuscar** (`window.READY`, `window.render(t)`, `window.DUR`, `window.TEXTS(t)`, `window.EV`).

## Render di GitHub CI

Workflow [`.github/workflows/render-film.yml`](../../.github/workflows/render-film.yml) merender video **silent** (tanpa audio, sesuai aturan repo):
- **Preview:** `12 fps` (otomatis pada PR atau `workflow_dispatch` default).
- **Final:** `30 fps` (jalankan `workflow_dispatch` dengan `fps: 30` setelah preview disetujui).

## Mux Backsound Lokal

Setelah mengunduh artifact `moviro-promo-morph-edit-12fps.mp4` (atau `-30fps.mp4`) dari GitHub Actions, gabungkan dengan potongan terbaik backsound (`0:49.0 – 1:21.0`, di mana **drop chorus jatuh tepat di `t = 7.0s`** pada Scene 3 Masuk Home):

```sh
ffmpeg -y \
  -i out/moviro-promo-morph-edit-30fps.mp4 \
  -ss 00:00:49.0 -t 32 -i "Business Background Music • Corporate BGM for Ads, Presentations, and Promo" \
  -c:v copy -c:a aac -b:a 192k \
  -af "afade=t=in:st=0:d=0.4,afade=t=out:st=30.8:d=1.2" \
  -shortest out/moviro-promo-morph-edit-final.mp4
```

## Kredit

- Animasi contoh pada layar player (Scene 7) terinspirasi dari **Big Buck Bunny** (CC BY 3.0, Blender Foundation).
