# Kas Karang Taruna REMASUK (PWA v2)

Aplikasi web mobile-first (PWA) untuk pencatatan kas Karang Taruna REMASUK yang terhubung ke Google Apps Script API v2.

## Struktur File
- `index.html` — Struktur seluruh layar aplikasi (7 layar v2)
- `styles.css` — Tampilan mobile-first (maksimal 480px, font Plus Jakarta Sans)
- `app.js` — Logika aplikasi & koneksi ke API Google Apps Script v2
- `manifest.webmanifest` — Konfigurasi PWA (Android & iPhone Safari)
- `sw.js` — Service Worker untuk cache aset statis (tidak menyimpan cache API)
- `icons/` — Ikon PNG aplikasi untuk Android & iPhone (`apple-touch-icon.png`)

## Cara Menjalankan di Laptop (Windows + VS Code)
1. Buka folder `remasuk-kas` di VS Code (**File > Open Folder...**).
2. **Cara termudah (pakai ekstensi Live Server)**:
   - Install ekstensi **Live Server** (oleh Ritwick Dey) di tab Extensions VS Code.
   - Klik kanan `index.html` > **Open with Live Server**.
   - Browser akan terbuka di `http://127.0.0.1:5500/index.html`.
   - Untuk tampilan HP di Chrome/Edge: tekan `F12` lalu klik ikon HP/Tablet (**Toggle device toolbar**, `Ctrl+Shift+M`).
3. **Atau pakai terminal VS Code (Python)**:
   ```powershell
   python -m http.server 8080
   ```
   Lalu buka `http://localhost:8080` di browser.

## Cara Deploy Gratis (Paling Simpel: Netlify Drop)
1. Buka https://app.netlify.com/drop dan daftar/login gratis (bisa pakai akun Google/GitHub).
2. Seret (**drag & drop**) seluruh folder `remasuk-kas` ke area upload di halaman Netlify Drop.
3. Dalam beberapa detik, aplikasi langsung online di URL `https://nama-acak.netlify.app` (Anda bisa ganti namanya di **Site settings > Change site name**).
4. Alternatif lain yang juga gratis: **GitHub Pages** atau **Vercel** (cukup upload folder ini ke repo GitHub lalu aktifkan Pages / import di Vercel).

## Cara Pasang di HP (iPhone & Android)
- **iPhone (Safari)**: Buka URL aplikasi di Safari > ketuk tombol **Bagikan (Share)** > pilih **Tambah ke Layar Utama (Add to Home Screen)** > **Tambah**.
- **Android (Chrome)**: Buka URL aplikasi di Chrome > ketuk menu titik tiga > pilih **Tambahkan ke layar utama / Install app**.
