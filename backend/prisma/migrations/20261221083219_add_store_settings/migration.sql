-- CreateTable
CREATE TABLE "StoreSettings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "storeName" TEXT NOT NULL DEFAULT 'Coffesy',
    "tagline" TEXT,
    "logoUrl" TEXT,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "operationalHours" TEXT,
    "timezone" TEXT NOT NULL DEFAULT 'wib',
    "currency" TEXT NOT NULL DEFAULT 'idr',
    "taxPercent" INTEGER NOT NULL DEFAULT 11,
    "priceFormat" TEXT,
    "onlineStore" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StoreSettings_pkey" PRIMARY KEY ("id")
);
