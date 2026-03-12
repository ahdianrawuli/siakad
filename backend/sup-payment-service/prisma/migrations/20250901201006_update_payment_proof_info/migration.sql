/*
  Warnings:

  - The `payment_info` column on the `payment_proof` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `payment_date` to the `payment_proof` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "payment"."payment_proof" ADD COLUMN     "payment_date" DATE NOT NULL,
DROP COLUMN "payment_info",
ADD COLUMN     "payment_info" JSONB;
