import { prisma } from "../lib/prisma.js";

export const getPublicStoreInfo = async () => {
  const settings = await prisma.storeSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
    select: {
      storeName: true,
      tagline: true,
      logoUrl: true,
      email: true,
      phone: true,
      address: true,
      operationalHours: true,
      timezone: true,
      currency: true,
      taxPercent: true,
      priceFormat: true,
      onlineStore: true,
      paymentGateways: true,
      allowCod: true,
      allowBankTransfer: true,
      activeCouriers: true,
      pickupCity: true,
      pickupPostalCode: true,
    },
  });

  return settings;
};