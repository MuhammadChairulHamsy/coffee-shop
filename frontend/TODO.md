add new fitur:


Catatan untuk Produksi (Bukan Celah Fungsional, Tapi Praktik Deploy):

1. baseURL, trustedOrigins, API_URL, redirectURI Google="Ganti dari localhost ke domain produksi"
2. BETTER_AUTH_SECRET, GOOGLE_CLIENT_SECRET, kredensial email="Gunakan secret manager (bukan .env ter-commit)"
3. HTTPS="Wajib untuk cookie Secure dan OAuth"
4. Cleanup session expired="Pertimbangkan cron job untuk menghapus session yang expiresAt < now"
5. Rate limit get-session: false="Di produksi bisa dikembalikan max: 1000 agar tetap ada proteksi"
6. Logging="Ganti console.log dengan logger (pino/Sentry)"
7. CSP/CORS="Sesuaikan dengan domain produksi"
