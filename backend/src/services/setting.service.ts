import { prisma } from "../lib/prisma.js";
import type { UpdateSettingsBody } from "../schemas/setting.schema.js";

export const getSettings = async () => {
  return prisma.storeSettings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });
};

export const updateSettings = async (body: UpdateSettingsBody) => {
  const { ...validBody } = body;
  return prisma.storeSettings.upsert({
    where: { id: 1 },
    update: body,
    create: { id: 1, ...validBody  },
  });
};
