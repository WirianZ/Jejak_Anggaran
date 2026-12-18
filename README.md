# PrajaHub
 
**PrajaHub** adalah aplikasi web layanan administrasi desa, transparansi anggaran dan proyek desa, serta partisipasi warga yang dibangun menggunakan **Laravel** dan **React** (dengan Vite dan Inertia.js).
 
*(Catatan: Di dalam struktur direktori/arsip saat ini, beberapa nama folder atau arsip masih menggunakan penamaan awal `Jejak_Anggaran` sebelum diseragamkan sepenuhnya ke **PrajaHub**.)*
 
---
 
## Akun Demo
 
Sebagian besar fitur PrajaHub hanya bisa diakses setelah login. Gunakan akun demo berikut untuk mencoba aplikasi. Login memakai **NIK** dan **password**.
 
| Peran | NIK | Password | Akses |
|---|---|---|---|
| Pegawai | `3517010101900011` | `12345678` | Dashboard pegawai: manajemen surat, buku kas, proyek & audit, pengaduan, wilayah dusun, profil desa, master user, FAQ |
| Warga | `3517014503920022` | `87654321` | Dashboard warga: pengajuan surat, pengaduan, partisipasi proyek, profil |
 
> **Peringatan:** Akun di atas hanya untuk demo dan pengembangan. Seluruh datanya fiktif. Jangan dipakai untuk data asli, dan ganti password atau nonaktifkan akun ini sebelum aplikasi dipakai secara resmi oleh desa.
 
---
 
## Ringkasan Fitur & Peran Pengguna
 
Aplikasi ini membagi pengalaman pengguna ke dalam beberapa area utama sesuai peran dan kebutuhan layanan desa:
 
### 1. Portal Publik / Landing (`resources/js/features/landing/` & `pages/landing/home.jsx`)
* **Hero & Info Strip:** Pengenalan layanan desa dan informasi ringkas.
* **Transparansi Anggaran:** Visualisasi dan rincian alokasi, arus kas (`cashdata`, `cashpanel`, `cashtable`), sektor (`sectorcard`, `sectordata`, `sectorpanel`), serta sumber dana (`sourcecard`, `sourcedata`, `sourcepanel`) beserta ringkasan dan tab navigasi.
* **Radar Proyek Desa:** Pemantauan dan eksplorasi proyek desa dilengkapi daftar proyek, filter, detail proyek, peta (`radarmap`), kartu foto (`photocard`), serta formulir unggahan/partisipasi (`uploadcard`).
* **Katalog, Integritas & FAQ:** Informasi katalog layanan/program, nilai integritas, serta tanya-jawab umum (FAQ).
 
### 2. Dashboard Warga (`resources/js/features/dashboard-warga/` & `pages/dashboard/warga.jsx`)
* **Pengajuan Surat:** Mengajukan permohonan surat administrasi desa melalui modal dan *stepper* alur pengajuan, memilih jenis surat, melampirkan berkas persyaratan, serta memantau status pengajuan dan riwayat surat.
* **Pengaduan Warga:** Menyampaikan laporan/pengaduan masyarakat berdasarkan kategori dan formulir pengaduan.
* **Partisipasi Proyek:** Melaporkan atau berpartisipasi pada proyek desa dengan form laporan dan unggahan foto (`photofield`, `reportform`, `reportmodal`).
* **Profil Pengguna:** Pengelolaan profil warga (`profilsection`) serta halaman profil akun (`pages/profile/home.jsx`).
 
### 3. Dashboard Pegawai / Admin Desa (`resources/js/features/dashboard-pegawai/` & `pages/pegawai/`)
* **Manajemen Surat & Master Jenis Surat:** Memverifikasi dan memproses pengajuan surat warga (filter meja kerja, panel aksi, pratinjau surat, riwayat status), mengelola master jenis surat, serta mencetak dokumen surat berbasis template Blade di `resources/views/surat/` (`domisili`, `kelahiran`, `nikah`, `skck`, `sktm`, `usaha`, lengkap dengan `_identitas.blade.php`, `_ttd.blade.php`, dan `layout.blade.php`).
* **Buku Kas Desa:** Mengelola pencatatan keuangan desa meliputi **Kas** (tabel, filter, statistik, form transaksi, detail transaksi, konfirmasi hapus, pratinjau lampiran, diagram arus kas), **Alokasi**, **Pendapatan**, serta grafik/statistik buku kas.
* **Manajemen Proyek & Audit:** Membuat, mengelola, menyaring, dan memantau anggaran, dokumentasi, riwayat, status, serta catatan/balasan audit proyek desa.
* **Layanan Pengaduan:** Meninjau detail pengaduan warga, membalas, menolak dengan alasan, mengarsipkan, serta memantau linimasa dan statistik pengaduan.
* **Wilayah Dusun & Profil Desa:** Mengelola data wilayah dusun (statistik penduduk, kepala dusun, struktur RT/RW, peta mini, riwayat perubahan), serta data profil dan pemerintahan desa (`config/desa.php` dan `ProfilDesaController`).
* **Master User & FAQ:** Mengelola akun pengguna/peran (`MasterUserController`, `RoleMiddleware`) serta daftar dan formulir FAQ (`FaqController`).
 
---
 
## Arsitektur & Struktur Direktori
 
```text
├── app/
│   ├── Http/
│   │   ├── Controllers/          # Auth, Surat, SuratTerbit, MasterJenisSurat, Pegawai, Pengaduan, ProfilDesa, WilayahDusun, MasterUser, Faq
│   │   └── Middleware/           # HandleInertiaRequests.php, RoleMiddleware.php
│   ├── Models/                   # User, Role, Surat, PengajuanSurat, SuratTerbit, LampiranSurat, Pengaduan, ProfilDesa, Wilayah, PerangkatDesa, Faq, RiwayatStatus
│   ├── Providers/                # AppServiceProvider.php
│   └── Support/                  # FieldSurat.php, TemplateSurat.php
├── bootstrap/                    # app.php, providers.php, cache/
├── config/                       # Konfigurasi Laravel termasuk config/desa.php
├── database/
│   ├── factories/                # UserFactory.php
│   ├── migrations/               # Skema tabel users, pengaduans, isian surat, tampil faq, master desa, dll.
│   └── seeders/                  # DatabaseSeeder.php
├── public/                       # index.php, .htaccess, aset gambar & publik
├── resources/
│   ├── css/                      # app.css (Tailwind CSS)
│   ├── js/
│   │   ├── app.jsx               # Entry point React + Inertia
│   │   ├── bootstrap.js
│   │   ├── components/           # auth/, layout/ (navbar, sidebar, header, dropdown, search), ui/
│   │   ├── features/             # landing/, dashboard-warga/, dashboard-pegawai/
│   │   ├── hooks/                # useinview.js
│   │   └── pages/                # Halaman Inertia (auth, dashboard, landing, pegawai, profile)
│   └── views/
│       ├── app.blade.php         # Root template Inertia
│       └── surat/                # Template cetak surat (domisili, kelahiran, nikah, skck, sktm, usaha)
├── routes/
│   ├── web.php                   # Rute aplikasi web & Inertia
│   └── console.php
├── storage/                      # app/, framework/, logs/
├── tests/                        # Feature/ dan Unit/
├── composer.json
├── package.json
└── vite.config.js
```
 
---
 
## Teknologi Utama
 
* **Backend:** PHP / Laravel (`artisan`, `composer.json`, `app/`, `routes/web.php`, `database/migrations/`).
* **Frontend:** React (`.jsx` / `.js`), Tailwind CSS (`resources/css/app.css`), dan Vite (`vite.config.js`, `package.json`) yang dihubungkan melalui Inertia.js (`HandleInertiaRequests.php`, `resources/views/app.blade.php`).
* **Template Dokumen:** Laravel Blade (`resources/views/surat/*.blade.php`) untuk penyajian dan pencetakan surat keterangan desa.
 
---
 
## Persiapan & Menjalankan Proyek di Lokal
 
1. **Salin berkas lingkungan dan instal dependensi:**
   ```bash
   cp .env.example .env
   composer install
   npm install
   ```
2. **Generate application key dan jalankan migrasi database:**
   ```bash
   php artisan key:generate
   php artisan migrate --seed
   ```
   *(Sesuaikan pengaturan koneksi database di `.env` terlebih dahulu; terdapat juga berkas `seed_faq_landing.sql` di direktori proyek.)*
3. **Jalankan server pengembangan (Backend Laravel & Frontend Vite):**
   ```bash
   php artisan serve
   ```
   Di terminal terpisah:
   ```bash
   npm run dev
   ```
4. **Login:** Buka aplikasi di browser lalu masuk memakai salah satu [akun demo](#akun-demo) di atas.
5. **Menjalankan pengujian:**
   ```bash
   php artisan test
   ```
 
---
 
