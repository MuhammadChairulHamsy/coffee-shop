"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Store,
  MapPin,
  CreditCard,
  Image as ImageIcon,
  CheckCircle2,
  UploadCloud,
} from "lucide-react";

/* ---------- KOMPONEN PEMBUNGKUS KARTU ---------- */
function SettingsCard({
  title,
  description,
  icon,
  children,
  action,
}: {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-[#0A0A0A] p-6 shadow-sm">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-neutral-100">{title}</h3>
          {description && (
            <p className="mt-1 text-xs text-neutral-400">{description}</p>
          )}
        </div>
        {icon && <div className="text-neutral-500">{icon}</div>}
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  );
}

/* ---------- HALAMAN UTAMA ---------- */
export default function SettingsPage() {
  const [activeTab, setActiveTab] = React.useState("umum");
  const [onlineStore, setOnlineStore] = React.useState(true);

  const tabs = [
    { id: "umum", label: "Umum & Profil" },
    { id: "pembayaran", label: "Pembayaran" },
    { id: "pengiriman", label: "Pengiriman & Kurir" },
    { id: "notifikasi", label: "Notifikasi" },
    { id: "keamanan", label: "Keamanan" },
  ];

  return (
    <div className="space-y-6 pb-10">
      {/* Header Halaman */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-50">
            Pengaturan Toko
          </h1>
          <p className="text-sm text-neutral-400">
            Konfigurasi profil rostery, operasional pengiriman, metode pembayaran, dan notifikasi sistem.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          <Button
            variant="outline"
            className="cursor-pointer border-neutral-800 bg-[#0A0A0A] text-neutral-300 hover:bg-neutral-800"
          >
            Batal
          </Button>
          <Button className="cursor-pointer bg-white text-black hover:bg-neutral-200">
            Simpan Perubahan
          </Button>
        </div>
      </div>

      {/* Tabs Navigasi */}
      <div className="flex w-full overflow-x-auto border-b border-neutral-800 pb-px">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap pb-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "border-b-2 border-white text-white"
                  : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Konten Grid (2 Kolom) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* KOLOM KIRI (Lebar 2/3) */}
        <div className="space-y-6 lg:col-span-2">
          
          {/* 1. Informasi Brand */}
          <SettingsCard
            title="Informasi Brand"
            description="Identitas utama yang tampil pada storefront dan invoice pelanggan."
            icon={<Store className="size-4" />}
          >
            <div className="space-y-6">
              {/* Logo */}
              <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 items-center justify-center rounded-lg border border-neutral-700 bg-neutral-800">
                    {/* Ganti dengan <Image src="/logo.png" /> jika ada */}
                    <ImageIcon className="size-5 text-neutral-500" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-neutral-200">Logo Toko</span>
                    <span className="text-[10px] text-neutral-500">PNG, JPG, atau SVG. Maksimal 2MB (disarankan 512x512px).</span>
                  </div>
                </div>
                <Button variant="secondary" size="sm" className="cursor-pointer bg-neutral-800 text-neutral-200 hover:bg-neutral-700">
                  <UploadCloud className="mr-2 size-3.5" /> Unggah Logo
                </Button>
              </div>

              {/* Form Fields */}
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-400">Nama Toko</Label>
                <Input
                  defaultValue="Coffesy Roastery"
                  className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-400">Tagline</Label>
                <Input
                  defaultValue="Artisanal Specialty Coffee & Micro-lot"
                  className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-xs text-neutral-400">Email Kontak</Label>
                  <Input
                    defaultValue="hello@coffesy.id"
                    className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-neutral-400">Nomor Telepon</Label>
                  <Input
                    defaultValue="+62 812-3456-7890"
                    className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                  />
                </div>
              </div>
            </div>
          </SettingsCard>

          {/* 2. Alamat & Jam Operasional */}
          <SettingsCard
            title="Alamat & Jam Operasional Roastery"
            description="Lokasi fisik perusahaan untuk dijadikan operasional pengambilan."
            icon={<MapPin className="size-4" />}
          >
            <div className="space-y-6">
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-400">Alamat Lengkap</Label>
                <Textarea
                  defaultValue="Jl. Kemang Raya No. 45, Jakarta Selatan"
                  className="min-h-20 resize-none border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                />
              </div>
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-xs text-neutral-400">Jam Operasional</Label>
                  <Input
                    defaultValue="Senin - Minggu, 08:00 - 20:00 WIB"
                    className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-neutral-400">Zona Waktu</Label>
                  <Select defaultValue="wib">
                    <SelectTrigger className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus:ring-neutral-700">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-neutral-800 bg-neutral-900">
                      <SelectItem value="wib">WIB / Asia/Jakarta (UTC+7)</SelectItem>
                      <SelectItem value="wita">WITA / Asia/Makassar (UTC+8)</SelectItem>
                      <SelectItem value="wit">WIT / Asia/Jayapura (UTC+9)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </SettingsCard>

          {/* 3. Preferensi Mata Uang & Pajak */}
          <SettingsCard
            title="Preferensi Mata Uang & Pajak"
            description="Pengaturan kalkulasi harga produk dan tarif PPN otomatis."
            icon={<CreditCard className="size-4" />}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-400">Mata Uang Default</Label>
                <Select defaultValue="idr">
                  <SelectTrigger className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus:ring-neutral-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-neutral-800 bg-neutral-900">
                    <SelectItem value="idr">IDR - Rupiah (Rp)</SelectItem>
                    <SelectItem value="usd">USD - US Dollar ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-400">PPN / Pajak (%)</Label>
                <Input
                  defaultValue="11%"
                  className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-neutral-400">Format Harga</Label>
                <Input
                  defaultValue="Rp 150.000"
                  className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 focus-visible:ring-neutral-700"
                />
              </div>
            </div>
          </SettingsCard>
        </div>

        {/* KOLOM KANAN (Lebar 1/3) */}
        <div className="space-y-6 lg:col-span-1">
          
          {/* 1. Status Toko */}
          <SettingsCard title="Status Toko">
            <div className="flex items-start justify-between">
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-black uppercase">
                {onlineStore ? "Online" : "Offline"}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              Atur ketersediaan storefront untuk pelanggan. Jika dinonaktifkan, mode Maintenance akan muncul di halaman checkout.
            </p>
            <div className="mt-5 flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-3">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-neutral-200">Terima Pesanan</span>
                <span className="text-[10px] text-neutral-500">Pelanggan dapat checkout</span>
              </div>
              <Switch
                checked={onlineStore}
                onCheckedChange={setOnlineStore}
                className="data-[state=checked]:bg-emerald-500"
              />
            </div>
          </SettingsCard>

          {/* 2. Integrasi Aktif */}
          <SettingsCard 
            title="Integrasi Aktif" 
            action={<span className="text-[10px] font-medium text-neutral-500">4 terhubung</span>}
          >
            <p className="mb-4 text-xs text-neutral-400">
              Gerbang pembayaran dan layanan pengiriman yang aktif di halaman checkout.
            </p>
            <div className="space-y-2">
              {/* List Integrasi */}
              {[
                { name: "Midtrans", sub: "Payment Gateway" },
                { name: "QRIS", sub: "Pembayaran Instan" },
                { name: "JNE", sub: "Kurir Reguler & YES" },
                { name: "GoSend", sub: "Pengiriman Same-Day" },
              ].map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-lg border border-neutral-800 bg-[#0A0A0A] p-2.5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-7 items-center justify-center rounded bg-neutral-800 text-[10px] font-bold text-neutral-300">
                      {item.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-neutral-200">{item.name}</span>
                      <span className="text-[9px] text-neutral-500">{item.sub}</span>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-500">
                    <CheckCircle2 className="size-3" /> AKTIF
                  </span>
                </div>
              ))}
            </div>
          </SettingsCard>

        </div>
      </div>
    </div>
  );
}