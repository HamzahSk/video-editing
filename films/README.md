# films

Satu folder per film/video. Isi tiap folder biasanya:

- `index.html` — scene deterministik (`window.__dolly.seek(t)`)
- `render.mjs` — capture frame headless + mux ffmpeg jadi video silent
- `package.json` — dependency render (three, playwright)
- `README.md` — konsep, timing, dan catatan QC film itu

Render test 12 fps dulu di GitHub CI, final 30 fps setelah disetujui.
