/*
  Warnings:

  - You are about to drop the column `is_paid` on the `spp_bills` table. All the data in the column will be lost.
  - Added the required column `status` to the `spp_bills` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "payment"."SppBillStatus" AS ENUM ('NOT_PAID', 'WAITING_VALIDATION', 'OVERDUE', 'PAID');

-- AlterTable
ALTER TABLE "payment"."spp_bills" DROP COLUMN "is_paid",
ADD COLUMN     "status" "payment"."SppBillStatus" NOT NULL;
