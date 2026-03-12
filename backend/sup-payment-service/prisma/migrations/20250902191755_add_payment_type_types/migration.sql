-- CreateEnum
CREATE TYPE "payment"."PaymentTypeEnum" AS ENUM ('PPDB', 'SPP', 'SERAGAM', 'LAIN_LAIN');

-- AlterTable
ALTER TABLE "payment"."payment_types" ADD COLUMN     "type" "payment"."PaymentTypeEnum";
