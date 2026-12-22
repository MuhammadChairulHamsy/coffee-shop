import { Tag } from "lucide-react";
import { TableCell, TableRow } from "@/components/ui/table";

type PromoEmptyStateProps = {
  variant?: "table" | "grid";
};

export function PromoEmptyState({ variant = "table" }: PromoEmptyStateProps) {
  const content = (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
      <div className="flex size-12 items-center justify-center rounded-full bg-neutral-900">
        <Tag className="size-5 text-neutral-500" />
      </div>
      <p className="text-sm font-medium text-neutral-200">Belum ada promo</p>
      <p className="text-xs text-neutral-500">
        Tambahkan promo pertama Anda dengan tombol &quot;New Promo&quot;
      </p>
    </div>
  );

  if (variant === "grid") {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-neutral-800 bg-[#0A0A0A]">
        {content}
      </div>
    );
  }

  return (
    <TableRow className="border-neutral-800">
      <TableCell colSpan={8} className="px-4 py-16 text-center">
        {content}
      </TableCell>
    </TableRow>
  );
}