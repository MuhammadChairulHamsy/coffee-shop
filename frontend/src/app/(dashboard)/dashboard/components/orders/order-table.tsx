import { MoreVertical, MapPin, CheckCircle2, Truck } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { OrderTableSkeleton } from "./order-table-skeleton";
import { Order } from "@/types";


type OrderTableProps = {
  orders: Order[];
  isLoading: boolean;
};

export function OrderTable({ orders, isLoading }: OrderTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/40 bg-[#141414]">
      <Table className="w-full text-left text-sm text-neutral-300">
        <TableHeader className="bg-[#1A1A1A]">
          <TableRow className="border-border/40 hover:bg-transparent">
            <TableHead className="px-5 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">No. Pesanan & Tanggal</TableHead>
            <TableHead className="px-5 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">Pelanggan</TableHead>
            <TableHead className="w-1/4 px-5 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">Detail Item & Kopi</TableHead>
            <TableHead className="px-5 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">Total Pembayaran</TableHead>
            <TableHead className="px-5 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">Metode Pengiriman</TableHead>
            <TableHead className="px-5 py-4 text-right text-[10px] font-medium uppercase tracking-wider text-neutral-500">Aksi</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {/* Render Skeleton */}
          {isLoading && <OrderTableSkeleton rows={5} />}

          {/* Render Data */}
          {!isLoading &&
            orders.map((order) => (
              <TableRow key={order.id} className="group border-border/40 hover:bg-white/5">
                <TableCell className="px-5 py-4 align-top">
                  <div className="font-semibold text-white">{order.id}</div>
                  <div className="mt-1 text-xs text-neutral-500">{order.date} - {order.time}</div>
                  <div className="mt-2 inline-flex items-center rounded bg-orange-500/10 px-2 py-0.5 text-[10px] font-bold text-orange-500">
                    {order.status}
                  </div>
                </TableCell>

                <TableCell className="px-5 py-4 align-top">
                  <div className="font-semibold text-white">{order.customer}</div>
                  <div className="text-xs text-neutral-500">{order.email}</div>
                </TableCell>

                <TableCell className="px-5 py-4 align-top">
                  <div className="space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex flex-col border-l-2 border-primary/50 pl-3">
                        <span className="font-medium text-white">{item.name}</span>
                        <span className="text-[11px] text-neutral-500">{item.notes}</span>
                      </div>
                    ))}
                  </div>
                </TableCell>

                <TableCell className="px-5 py-4 align-top">
                  <div className="font-semibold text-white">{order.amount}</div>
                  <div className="mt-2 inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-500">
                    <CheckCircle2 className="h-3 w-3" /> Lunas
                  </div>
                </TableCell>

                <TableCell className="px-5 py-4 align-top">
                  <div className="flex items-center gap-2 font-medium text-white">
                    <Truck className="h-4 w-4 text-neutral-500" />
                    {order.method}
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-[11px] text-neutral-500">
                    <MapPin className="h-3 w-3" /> {order.location}
                  </div>
                </TableCell>

                <TableCell className="px-5 py-4 text-right align-top">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-500 hover:text-white">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      {/* Empty State */}
      {!isLoading && orders.length === 0 && (
        <div className="p-10 text-center text-neutral-500">
          Tidak ada pesanan yang cocok dengan pencarian Anda.
        </div>
      )}
    </div>
  );
}