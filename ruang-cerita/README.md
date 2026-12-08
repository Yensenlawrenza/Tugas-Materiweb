# Ruang Cerita — Layanan Konsultasi & Curhat dengan Psikolog

**Ruang Cerita** adalah aplikasi web *full-stack* untuk layanan konsultasi dan ruang aman bercerita bersama psikolog. Aplikasi ini dirancang untuk mengelola pendaftaran anggota (*member*), menyimpan data secara permanen di basis data relasional, serta menampilkan daftar dan statistik anggota secara *real-time*.

## Fitur Utama
* **Pendaftaran & Manajemen Member (CRUD):** Mendukung penambahan, pembacaan, pembaruan, dan penghapusan data anggota lengkap dengan validasi data serta pencegahan duplikasi NIK.
* **Statistik Member Real-Time:** Menampilkan ringkasan total anggota, persebaran berdasarkan topik konsultasi, dan jenis kelamin langsung dari database.
* **Antarmuka Web Terintegrasi:** Dilengkapi halaman Beranda, Pendaftaran, Galeri, Daftar Member, Konsultasi, dan Artikel yang terhubung penuh dengan REST API backend.

## Teknologi yang Digunakan
* **Frontend:** React, Vite
* **Backend:** NestJS (Node.js)
* **Database & ORM:** PostgreSQL, Prisma ORM