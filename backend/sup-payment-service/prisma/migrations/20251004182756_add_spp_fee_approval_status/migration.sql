/*
  Warnings:

  - Added the required column `status` to the `spp_fees` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "payment"."SppFeeStatus" AS ENUM ('DRAFT', 'APPROVED', 'CLOSED');

-- AlterTable
ALTER TABLE "payment"."spp_fees" ADD COLUMN     "status" "payment"."SppFeeStatus" NOT NULL;
