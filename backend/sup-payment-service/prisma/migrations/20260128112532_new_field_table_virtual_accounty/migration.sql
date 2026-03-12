-- AlterEnum
ALTER TYPE "payment"."InvoiceStatus" ADD VALUE 'PAIR_PAYMENT';

-- AlterTable
ALTER TABLE "payment"."virtual_account" ADD COLUMN     "payment_amount" TEXT DEFAULT '0';
