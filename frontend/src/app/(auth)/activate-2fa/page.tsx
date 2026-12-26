import { TwoFactorCard } from "@/app/(dashboard)/dashboard/components/settings/two-factor-card";

export default function ActivateTwoFactorPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-50">
          Aktivasi Autentikasi Dua Faktor (2FA)
        </h1>
        <p className="text-sm text-neutral-400">
          Toko Anda mewajibkan 2FA. Aktifkan sekarang untuk melanjutkan.
        </p>
      </div>
      <TwoFactorCard />
    </div>
  );
}