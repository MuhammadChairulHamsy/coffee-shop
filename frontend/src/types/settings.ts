import type { ApiError } from "@/lib/api-error";

export type SettingsCardProps = {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export type SettingsTab =
  | "umum"
  | "pembayaran"
  | "pengiriman"
  | "notifikasi"
  | "keamanan";

export type SettingsTabsProps = {
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
};

export type StoreStatusCardProps = {
  onlineStore: boolean;
  onToggle: (value: boolean) => void;
};

export type IntegrationsCardProps = {
  integrations: {
    name: string;
    sub: string;
  }[];
};

export type SettingsFormProps = {
  isLoading?: boolean;
  isError?: boolean;
  error?: ApiError | null;
};