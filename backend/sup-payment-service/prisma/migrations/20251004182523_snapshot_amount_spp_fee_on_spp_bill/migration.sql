/*
  Warnings:

  - Added the required column `amount_due` to the `spp_bills` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "payment"."spp_bills" ADD COLUMN     "amount_due" INTEGER NOT NULL;
