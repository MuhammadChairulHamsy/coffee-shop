import { prisma } from "../lib/prisma.js";
import type { UpdateSettingsBody } from "../schemas/settings.schema.js";

/**
 * Ambil settings toko.
 * Jika belum ada, buat default otomatis (id = 1).
 */
export const getSettings = async () => {
  return prisma.storeSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });
};

/**
 * Update settings toko.
 * Jika belum ada, buat dulu (upsert).
 */
export const updateSettings = async (body: UpdateSettingsBody) => {
  return prisma.storeSettings.upsert({
    where: { id: 1 },
    update: {
      ...(body.storeName !== undefined && { storeName: body.storeName }),
      ...(body.tagline !== undefined && { tagline: body.tagline || null }),
      ...(body.logoUrl !== undefined && { logoUrl: body.logoUrl || null }),
      ...(body.email !== undefined && { email: body.email }),
      ...(body.phone !== undefined && { phone: body.phone }),
      ...(body.address !== undefined && { address: body.address }),
      ...(body.operationalHours !== undefined && { operationalHours: body.operationalHours || null }),
      ...(body.timezone !== undefined && { timezone: body.timezone }),
      ...(body.currency !== undefined && { currency: body.currency }),
      ...(body.taxPercent !== undefined && { taxPercent: body.taxPercent }),
      ...(body.priceFormat !== undefined && { priceFormat: body.priceFormat || null }),
      ...(body.onlineStore !== undefined && { onlineStore: body.onlineStore }),
    },
    create: { id: 1, ...body },
  });
};