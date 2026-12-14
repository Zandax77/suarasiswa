# Panduan Deploy SUARA SISWA ke hPanel (Hostinger) dengan MySQL

Panduan langkah demi langkah untuk mengunggah dan menjalankan aplikasi SUARA SISWA di hPanel Hostinger (atau cPanel) menggunakan Node.js dan Database MySQL.

---

## 1. Persiapan Database MySQL di hPanel
1. Login ke **hPanel Hostinger**.
2. Buka menu **Database** > **MySQL Databases**.
3. Buat database baru (contoh: `u123456789_suarasiswa`) beserta username dan password database.
4. Buka **phpMyAdmin** pada database tersebut.
5. Pilih tab **Import**, lalu unggah file `database.sql` yang ada di root project ini untuk membuat seluruh tabel (`school_info`, `aspirations`, `comments`, dll.).

---

## 2. Pengaturan Environment (.env)
Buat file `.env` di root project (atau atur Environment Variables di hPanel Node.js selector) dengan konfigurasi berikut:

```env
PORT=3000
DB_HOST=localhost
DB_USER=u123456789_dbuser
DB_PASSWORD=PasswordDatabaseKamu123!
DB_NAME=u123456789_suarasiswa
DB_PORT=3306
```

---

## 3. Build Aplikasi (Frontend & Backend)
Jalankan perintah berikut di komputer lokal atau terminal build untuk menghasilkan folder `dist` (frontend) dan menyiapkan file server:

```bash
npm install
npm run build
```

---

## 4. Unggah ke hPanel (File Manager / Git)
1. Kompres atau unggah file project ke direktori web root hPanel Anda (misal: `/domains/namadomain.com/public_html/` atau sub-direktori Node.js app).
2. Pastikan file berikut ada di server:
   - Folder `dist/` (hasil build frontend)
   - `server.ts` / `server.js`
   - `package.json`
   - `.env`

---

## 5. Konfigurasi Node.js di hPanel
1. Di hPanel, buka menu **Advanced** > **Setup Node.js App**.
2. Klik **Create Application**:
   - **Node.js version**: Pilih versi terbaru (misal: 20.x atau 18.x).
   - **Application mode**: `Production`.
   - **Application root**: Folder tempat file project diunggah.
   - **Application startup file**: `server.ts` (atau `server.js`).
3. Klik **Create**, lalu jalankan **Run NPM Install** pada panel Node.js.
4. Mulai ulang aplikasi (*Restart*). Aplikasi Anda kini sudah online terhubung dengan database MySQL hPanel!
