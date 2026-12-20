"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useReplyReview } from "@/hooks/use-reviews";
import { toApiError } from "@/lib/api-error";
import type { Review } from "@/schemas/review.schema";
import { Loader2 } from "lucide-react";

type ReviewReplyDialogProps = {
  review: Review | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ReviewReplyDialog({ review, open, onOpenChange }: ReviewReplyDialogProps) {
  const mutation = useReplyReview();
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setMessage(review?.replyMessage ?? "");
    }
  }, [open, review]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!review || !message.trim()) return;
    try {
      await mutation.mutateAsync({ id: review.id, replyMessage: message });
      toast.success("Balasan berhasil dikirim");
      onOpenChange(false);
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  };

  if (!review) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Balas Ulasan</DialogTitle>
          <DialogDescription>
            Balas ulasan dari <b>{review.customerName}</b> tentang {review.productName}.
          </DialogDescription>
        </DialogHeader>

        <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-3 text-sm">
          <div className="mb-1 flex items-center gap-2 text-xs text-neutral-500">
            <span>★ {review.rating.toFixed(1)}</span>
            <span>•</span>
            <span>{new Date(review.createdAt).toLocaleDateString("id-ID")}</span>
          </div>
          <p className="text-neutral-300">{review.comment}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis balasan Anda..."
            rows={4}
            className="resize-none"
          />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={mutation.isPending || !message.trim()}>
              {mutation.isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
              Kirim Balasan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}