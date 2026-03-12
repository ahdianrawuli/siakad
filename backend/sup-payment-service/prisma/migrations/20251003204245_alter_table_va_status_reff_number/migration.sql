-- AlterTable
ALTER TABLE "payment"."virtual_account" ADD COLUMN     "datetime_payment" TIMESTAMP(3),
ADD COLUMN     "references_number" TEXT,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'created';
