# WaterWatch Frontend v2 (Production-Ready — Tanpa Akun Demo)

Repositori khusus **Frontend WaterWatch** (React + Vite + React Router, struktur SpotKos) yang sudah terhubung penuh ke **Backend Microservices Python (`waterwatch-backend-v2`)**.

## Perubahan Penting di v2
- **Akun Demo & Data Simulasi Dihapus 100%:** Tidak ada lagi kredensial demo, `DEMO_USERS`, maupun label "Data Simulasi".
- **Register & Login Asli:** Halaman `/auth` langsung terhubung ke `POST /api/register` dan `POST /api/login` menggunakan token Bearer JWT asli.
- **Upload Foto Asli:** Halaman `/buat-laporan` mengunggah file gambar sungguhan ke server backend (`/api/reports/upload-photo`) sebelum menyimpan laporan.
- **Proteksi Rute `/admin`:** Dashboard Admin hanya dapat diakses oleh pengguna dengan peran `admin` yang login melalui `/auth` (kredensial admin tidak ditampilkan di UI).

## Menjalankan
```bash
npm install
copy .env.example .env
npm run dev
```
Atur `VITE_API_URL` di `.env` (atau Environment Variables Vercel) ke URL API Gateway backend (`http://localhost:5000` atau URL Cloudflare Tunnel Anda).
