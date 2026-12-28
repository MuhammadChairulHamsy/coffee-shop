add new fitur:

<!-- 1. Email verification -->
<!-- 2. Forgot password flow -->
<!-- 4. Rate limiting login/register -->
<!-- 5. Password policy lanjutan (uppercase, number, special) -->
<!-- 6. autoSignIn behavior -->
<!-- 7. Error handling 401 di proxy -->
<!-- 8. OAuth user tanpa password -->
<!-- 9. Perubahan password/2FA
 - Hanya toggle, belum terhubung ke Better Auth
 - Fitur belum fungsional -->
<!-- 10. Middleware requireAdmin untuk /api/audit-logs -->
<!-- 11. Pencatatan audit untuk ENABLE_2FA, DISABLE_2FA, CHANGE_PASSWORD, REVOKE_SESSION -->
<!-- 12. Kebijakan enforce2FA yang mengecualikan akun Google     (atau memberi pesan jelas) -->

<!-- 13. Preview logoUrl di storefront -->
<!-- 14. Konfirmasi hapus logo -->
<!-- 15. login akun google -->

Catatan untuk Produksi (Bukan Celah Fungsional, Tapi Praktik Deploy):

1. baseURL, trustedOrigins, API_URL, redirectURI Google="Ganti dari localhost ke domain produksi"
2. BETTER_AUTH_SECRET, GOOGLE_CLIENT_SECRET, kredensial email="Gunakan secret manager (bukan .env ter-commit)"
3. HTTPS="Wajib untuk cookie Secure dan OAuth"
4. Cleanup session expired="Pertimbangkan cron job untuk menghapus session yang expiresAt < now"
5. Rate limit get-session: false="Di produksi bisa dikembalikan max: 1000 agar tetap ada proteksi"
6. Logging="Ganti console.log dengan logger (pino/Sentry)"
7. CSP/CORS="Sesuaikan dengan domain produksi"
