add new fitur:
1. Laporan Penjualan & Ringkasan Dashboard (Analitik)
Saat ini /dashboard hanya ringkasan statis. Yang perlu ditambahkan:

- Statistik penjualan: total pendapatan hari ini/bulan, jumlah order, rata-rata nilai order.

- Grafik tren (7/30 hari) — bisa pakai recharts atau tabel ringkas.

- Produk terlaris (top 5 berdasarkan qty terjual).

- Order per status (pending, confirmed, roasting, shipping, completed, cancelled).

- Export laporan penjualan periode tertentu.

- Endpoint: GET /api/orders/summary?range=7d|30d, GET /api/dashboard/overview.

2. Audit Log untuk Aksi Order/Produk/Promo/Review
Audit log saat ini mencatat UPDATE_SETTINGS dan aksi keamanan. Tambahkan pencatatan untuk:

- CREATE_ORDER, UPDATE_ORDER_STATUS, CANCEL_ORDER, DELETE_ORDER

- CREATE_PRODUCT, UPDATE_PRODUCT, DELETE_PRODUCT

- CREATE_PROMO, UPDATE_PROMO, DELETE_PROMO

- APPROVE_REVIEW, HIDE_REVIEW, REPLY_REVIEW

- CREATE_USER, UPDATE_USER, DELETE_USER, SUSPEND_USER

- BULK_DELETE_USERS

3. Integrasi Pembayaran & Kurir
- Payment gateway (Midtrans/Xendit): tombol "Cek Status Pembayaran", webhook otomatis ubah paymentStatus.

- Cek ongkir (RajaOngkir/Biteship) di form manual order atau checkout.

- Validasi nomor resi per kurir + tombol lacak.

4. UX & Konsistensi Dashboard
- Global search / command palette (Ctrl+K).
- Dark/light mode toggle (jika diinginkan).

5. Tambah rate limit untuk PATCH /orders/:id/status, POST /orders, PATCH /settings

6. Breadcrumb / page title dinamis	Di layout dashboard


Catatan untuk Produksi (Bukan Celah Fungsional, Tapi Praktik Deploy):

1. baseURL, trustedOrigins, API_URL, redirectURI Google="Ganti dari localhost ke domain produksi"
2. BETTER_AUTH_SECRET, GOOGLE_CLIENT_SECRET, kredensial email="Gunakan secret manager (bukan .env ter-commit)"
3. HTTPS="Wajib untuk cookie Secure dan OAuth"
4. Cleanup session expired="Pertimbangkan cron job untuk menghapus session yang expiresAt < now"
5. Rate limit get-session: false="Di produksi bisa dikembalikan max: 1000 agar tetap ada proteksi"
6. Logging="Ganti console.log dengan logger (pino/Sentry)"
7. CSP/CORS="Sesuaikan dengan domain produksi"
