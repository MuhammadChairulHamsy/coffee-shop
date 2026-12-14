"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

export async function toggleProductLike(productId: number, isCurrentlyLiked: boolean) {
  try {
    const reqHeaders = await headers();
    const cookieHeader = reqHeaders.get("cookie") || "";
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    const response = await fetch(`${apiUrl}/api/products/${productId}/like`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "cookie": cookieHeader, 
      },
      body: JSON.stringify({ is_liked: !isCurrentlyLiked }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        return { success: false, error: "Silakan login terlebih dahulu untuk menyukai produk." };
      }
      return { success: false, error: "Gagal memperbarui status favorit." };
    }

    revalidatePath("/");
    
    return { success: true };

  } catch (error) {
    console.error("Action toggleProductLike error:", error);
    return { success: false, error: "Terjadi kesalahan pada server." };
  }
}