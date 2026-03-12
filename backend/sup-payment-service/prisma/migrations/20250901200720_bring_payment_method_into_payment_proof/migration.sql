/*
  Warnings:

  - You are about to drop the column `payment_method` on the `invoices` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "payment"."invoices" DROP COLUMN "payment_method";

-- AlterTable
ALTER TABLE "payment"."payment_proof" ADD COLUMN     "payment_method" "payment"."PaymentMethod";
