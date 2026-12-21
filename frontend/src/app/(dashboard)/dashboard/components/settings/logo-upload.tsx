"use client";

import * as React from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Image as ImageIcon, UploadCloud, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadService } from "@/services/upload.service";
import { toApiError } from "@/lib/api-error";

type LogoUploadProps = {
  value: string | null | undefined;
  onChange: (url: string | null) => void;
};

export function LogoUpload({ value, onChange }: LogoUploadProps) {
  const [isUploading, setIsUploading] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleSelectFile = () => inputRef.current?.click();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validasi ukuran
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Ukuran file maksimal 2MB");
      return;
    }

    // Validasi tipe
    const allowedTypes = ["image/png", "image/jpeg", "image/svg+xml", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Format harus PNG, JPG, SVG, atau WebP");
      return;
    }

    try {
      setIsUploading(true);
      const url = await uploadService.uploadImage(file);
      onChange(url);
      toast.success("Logo berhasil diunggah");
    } catch (error) {
      toast.error(toApiError(error).message);
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleRemove = () => {
    onChange(null);
  };

  return (
    <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex items-center gap-4">
        <div className="flex size-12 items-center justify-center overflow-hidden rounded-lg border border-neutral-700 bg-neutral-800">
          {value ? (
            <Image
              src={value}
              alt="Logo toko"
              width={48}
              height={48}
              className="size-full object-contain"
              unoptimized
            />
          ) : (
            <ImageIcon className="size-5 text-neutral-500" />
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-neutral-200">Logo Toko</span>
          <span className="text-[10px] text-neutral-500">
            PNG, JPG, SVG, atau WebP. Maksimal 2MB (disarankan 512x512px).
          </span>
        </div>
      </div>

      <div className="flex gap-2">
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            className="cursor-pointer text-neutral-400 hover:text-rose-400"
            aria-label="Hapus logo"
          >
            <X className="size-4" />
          </Button>
        )}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={handleSelectFile}
          disabled={isUploading}
          className="cursor-pointer bg-neutral-800 text-neutral-200 hover:bg-neutral-700"
        >
          {isUploading ? (
            <>
              <Loader2 className="mr-2 size-3.5 animate-spin" /> Mengunggah...
            </>
          ) : (
            <>
              <UploadCloud className="mr-2 size-3.5" /> Unggah Logo
            </>
          )}
        </Button>
      </div>
    </div>
  );
}