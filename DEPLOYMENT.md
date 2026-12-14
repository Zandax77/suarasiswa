# Panduan Deploy SUARA SISWA ke Hostinger hPanel

Aplikasi **SUARA SISWA** telah dikonfigurasi agar siap di-deploy ke **Hostinger hPanel** melalui dua metode:
1. **Metode A — Hostinger Node.js Web App (Full-Stack + MySQL)** — direkomendasikan untuk paket hosting yang mendukung Node.js (Business / Cloud / VPS / Node.js Web App).
2. **Metode B — Shared Hosting Biasa (`public_html` Statis)** — tanpa Node.js, cukup unggah isi folder `dist/` hasil build.

---

## Metode A: Deploy ke Node.js Web App di hPanel (+ MySQL)

### 1. Persiapan Database MySQL di hPanel
1. Login ke **hPanel Hostinger**, lalu buka **Databases** > **MySQL Databases**.
2. Buat database baru (contoh: `u123456789_suarasiswa`) beserta username dan password database.
3. Klik **Enter phpMyAdmin** pada database tersebut.
4. Buka tab **Import**, lalu unggah file `database.sql` dari root project untuk membuat seluruh tabel (`school_info`, `aspirations`, `status_history`, `comments`, `official_responses`, `announcements`, `polls`, `poll_options`, dan `users`).

### 2. Konfigurasi Build & Environment
1. Pastikan file `.env` (atau menu **Environment Variables** pada pengaturan Node.js di hPanel) diisi sesuai `.env.example`:
   ```env
   NODE_ENV=production
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=u123456789_suarasiswa
   DB_PASSWORD=PasswordDatabaseKamu
   DB_NAME=u123456789_suarasiswa
   ```
   *(Catatan: `PORT` biasanya diisi otomatis oleh hPanel, cukup pastikan `NODE_ENV=production` dan variabel `DB_*` terisi).*

### 3. Deploy via GitHub atau Upload Manual (ZIP)

#### Opsi 3A: Deploy Langsung via GitHub di hPanel (Node.js Web App)
1. Buka hPanel > **Websites** > **Add Website** > **Node.js Web App** (atau menu **Deploy** / **Git**).
2. Hubungkan repository GitHub project ini.
3. Isi konfigurasi berikut pada panel Hostinger:
   - **Node.js version**: `20.x` atau `22.x`
   - **Build command**: `npm run build`
   - **Start command / Entry point**: `npm start` (atau pilih startup file `server.js`)
4. Tambahkan Environment Variables dari langkah 2, lalu klik **Deploy**.

#### Opsi 3B: Build Lokal lalu Unggah Manual ke File Manager hPanel
1. Jalankan di komputer lokal:
   ```bash
   npm install
   npm run build
   ```
   Perintah ini menghasilkan folder `dist/` (frontend + `.htaccess` + PWA) dan file `server.js` (server Express siap produksi).
2. Kompres menjadi `.zip` berisi:
   - `dist/`
   - `server.js`
   - `package.json`
   - `package-lock.json` (jika ada)
   - `.env`
3. Unggah dan ekstrak ke direktori aplikasi Node.js di File Manager hPanel, jalankan **NPM Install** (production dependencies), lalu atur **Application startup file** ke `server.js` dan klik **Restart**.

### 4. Verifikasi Deployment
Buka `https://domainkamu.com/api/health`. Jika berhasil, server akan merespons JSON berisi `"status": "ok"` dan `"database": "connected"`.

---

## Metode B: Deploy ke `public_html` Statis (Tanpa Node.js)

Jika paket hosting Anda tidak menyertakan Node.js App:
1. Jalankan build di komputer lokal:
   ```bash
   npm install
   npm run build
   ```
2. Buka **File Manager** hPanel > masuk ke folder `/public_html/`.
3. Unggah seluruh **isi** dari folder `dist/` ke `/public_html/` (pastikan file tersembunyi `.htaccess` ikut terunggah agar rute SPA dan PWA berfungsi normal).
4. Aktifkan **Force HTTPS** di hPanel > **Security** > **SSL** agar kamera & fitur install PWA berjalan sempurna di perangkat mobile.
