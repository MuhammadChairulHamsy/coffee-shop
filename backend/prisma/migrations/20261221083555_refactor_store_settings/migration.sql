-- AlterTable
ALTER TABLE "StoreSettings" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "email" SET DEFAULT 'hello@coffesy.id',
ALTER COLUMN "phone" SET DEFAULT '+62 812-3456-7890',
ALTER COLUMN "address" SET DEFAULT 'Jl. Sukun, Sumatra Utara';
