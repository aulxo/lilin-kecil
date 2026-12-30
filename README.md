# Lilin Kecil — Web Edition (GitHub Pages)

Versi web romantis dan responsif (nyaman dibuka di **HP Android / iPhone** maupun laptop) dari animasi penyusunan buket **3 bunga Gerbera** lagu **Lilin Kecil**.

## Struktur File
```text
lilin_kecil_web/
├── index.html
├── style.css
├── app.js
├── README.md
└── assets/
    └── audio/
        └── lilin_kecil.mp3
```

## Cara Upload ke GitHub & Dapat Link Gratis (GitHub Pages)
1. Buat repository baru di GitHub (mis. nama repo: `lilin-kecil`), pilih **Public** agar GitHub Pages gratis aktif.
2. Klik **Add file → Upload files**, lalu seret **isi** folder `lilin_kecil_web/` (pastikan `index.html`, `style.css`, `app.js`, dan folder `assets/audio/lilin_kecil.mp3` berada langsung di root repo).
3. Klik **Commit changes**.
4. Masuk ke menu **Settings → Pages**.
5. Pada bagian **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: pilih `main` dan folder `/ (root)` → klik **Save**.
6. Tunggu sekitar 1–2 menit lalu refresh halaman **Pages**. Link gratis kamu akan muncul:
   ```text
   https://<username-github>.github.io/lilin-kecil/
   ```
7. Buka link tersebut di HP → ketuk **`[ MULAI ]`** untuk memutar lagu dan animasi buket.

## Catatan
- Mengganti lagu: timpa `assets/audio/lilin_kecil.mp3` (format MP3 direkomendasikan agar lancar di iPhone & Android).
- Mengedit lirik/timestamp: ubah array `LYRICS` di bagian atas `app.js`.
- Pastikan mematuhi hak cipta audio jika repository dibuat *Public* dan dibagikan luas.
