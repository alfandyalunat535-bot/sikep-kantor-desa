# SIKEP Desa

Sistem Informasi Kepegawaian Kantor Desa — proyek pembelajaran berbasis HTML, CSS, dan JavaScript.

## Fitur
- Login admin (demo)
- Dashboard ringkasan pegawai
- 50 data contoh pegawai lengkap (ID unik, nama, jabatan, bagian, telepon, jenis kelamin, status, tanggal bergabung)
- CRUD data pegawai (tambah, lihat, ubah, hapus)
- Pengelolaan data jabatan dan bagian
- Pencarian pegawai
- Laporan dan cetak
- Penyimpanan data menggunakan LocalStorage

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka folder `SIKEP-DESA` di Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server, atau buka langsung melalui browser.
4. Login dengan:
   - Username: `admin`
   - Password: `admin123`

## Publikasi ke GitHub Pages
1. Buat repository baru bernama `sikep-desa` di GitHub.
2. Upload seluruh isi folder proyek (bukan file ZIP).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publikasi selesai. Buka alamat Pages yang ditampilkan GitHub.

## Catatan penting
- Aplikasi ini merupakan prototipe pembelajaran front-end.
- Aplikasi mengisi data contoh hingga total 50 pegawai saat pertama kali dibuka. Data pegawai yang sudah tersimpan tidak ditimpa.
- Data disimpan di LocalStorage browser. Data tidak otomatis tersinkronisasi antarperangkat atau antarbrowser.
- Login demo menggunakan JavaScript, sehingga bukan sistem autentikasi yang aman untuk penggunaan produksi.
- Jangan memasukkan data pribadi atau data pegawai yang sebenarnya.
