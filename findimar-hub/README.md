# Findimar Ecosystem Hub

Website hub pemberdayaan UMKM & desa mitra (Desa Genjahan, dll).

- **Tampilan website** (folder `public/`) → di-hosting di **Netlify**, kodenya disimpan di **GitHub**.
- **Database & server** (folder `apps-script/`) → tetap di **Google Apps Script + Google Sheets**.

Website di Netlify menghubungi Apps Script lewat internet (file `public/api.js` → fungsi `doPost` di `Kode.gs`).

```
findimar-hub/
├── netlify.toml          ← pengaturan Netlify (folder publish, link /desa/...)
├── public/               ← yang di-upload ke Netlify
│   ├── index.html        ← halaman utama
│   ├── config.js         ← ISI URL WEB APP APPS SCRIPT DI SINI
│   ├── api.js            ← penghubung ke Apps Script (jangan diubah)
│   └── menuhub.js        ← fitur Kelola Menu Hub (Super Admin)
└── apps-script/          ← salinan kode server (ditempel ke Apps Script, bukan ke Netlify)
    ├── Kode.gs
    ├── index.html        ← versi lama (dibuka langsung dari link Apps Script)
    └── menuhub.html
```

---

## Langkah 1 — Perbarui Apps Script

1. Buka proyek Apps Script Anda.
2. Ganti isi **`Kode.gs`** dengan isi `apps-script/Kode.gs` (versi ini punya fungsi `doPost` untuk Netlify).
3. Simpan.
4. **Deploy → Kelola deployment → ikon pensil (Edit)**:
   - Versi: **Versi baru**
   - Jalankan sebagai: **Saya (akun Anda)**
   - Yang memiliki akses: **Siapa saja (Anyone)** ← wajib, bukan "Siapa saja yang memiliki akun Google"
   - Klik **Deploy**.
5. Salin **URL Web App** (berakhiran `/exec`).
6. Tes: buka `URL_WEB_APP?api=ping` di browser. Jika muncul tulisan seperti `{"ok":true,...}`, API sudah aktif.

> Mengedit deployment yang sama membuat URL `/exec` tidak berubah, jadi `config.js` tidak perlu diganti setiap update.

## Langkah 2 — Isi `config.js`

Buka `public/config.js`, ganti tulisan `GANTI_DENGAN_URL_WEB_APP_APPS_SCRIPT_ANDA` dengan URL dari Langkah 1:

```js
window.FINDIMAR_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycb..../exec'
};
```

## Langkah 3 — Upload ke GitHub (tanpa aplikasi tambahan)

1. Login ke <https://github.com> → klik **+** (kanan atas) → **New repository**.
2. Nama repository: misalnya `findimar-hub` → pilih **Public** atau **Private** → **Create repository**.
3. Di halaman repository baru, klik **uploading an existing file**.
4. Ekstrak file ZIP ini, lalu **seret semua isi folder `findimar-hub`** (`netlify.toml`, `README.md`, `.gitignore`, folder `public`, folder `apps-script`) ke halaman GitHub.
   - Pastikan `netlify.toml` ada di paling atas (bukan di dalam folder lain).
   - File `.gitignore` tersembunyi di beberapa komputer — tidak masalah jika tidak ikut.
5. Klik **Commit changes**.

## Langkah 4 — Hubungkan ke Netlify

1. Login ke <https://app.netlify.com> (bisa pakai akun GitHub).
2. **Add new site → Import an existing project → GitHub**.
3. Izinkan Netlify mengakses GitHub, lalu pilih repository `findimar-hub`.
4. Pengaturan build otomatis terbaca dari `netlify.toml`:
   - Build command: *(kosong)*
   - Publish directory: `public`
5. Klik **Deploy**. Setelah selesai, website tersedia di `https://nama-acak.netlify.app`
   (bisa diganti di **Site configuration → Change site name**).

## Langkah 5 — Cek

- Halaman Muka tampil dan daftar mitra muncul → koneksi ke Apps Script berhasil.
- Link desa: `https://namasitus.netlify.app/desa/genjahan` atau `?mitra=desa-genjahan`.
- Login admin, coba simpan produk.

Jika muncul pesan:
| Pesan | Penyebab |
|---|---|
| *API_URL belum diatur* | `config.js` belum diisi |
| *Respons server bukan JSON* | Akses Web App bukan **Siapa saja**, atau Kode.gs belum versi baru / belum Deploy versi baru |
| *Fungsi tidak dikenal* | Kode.gs di Apps Script masih versi lama |
| *Tidak bisa terhubung ke server* | URL di `config.js` salah atau koneksi internet |

## Cara update ke depannya

- **Ubah tampilan** (`public/...`): edit file di GitHub (ikon pensil) → Commit. Netlify otomatis memperbarui website dalam 1–2 menit.
- **Ubah server** (`Kode.gs`): tempel ke Apps Script → **Deploy → Kelola deployment → Edit → Versi baru**. Simpan juga salinannya di `apps-script/Kode.gs` agar GitHub tetap jadi cadangan.

## Catatan

- Fungsi setup (`jalankanSetupOtomatis`) tidak bisa dipanggil dari website — tetap dijalankan dari editor Apps Script.
- Link Apps Script lama (`.../exec` dibuka langsung di browser) tetap berfungsi seperti biasa.
