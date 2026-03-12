/*
  Warnings:

  - Changed the type of `income_per_month` on the `parents` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "student"."ParentIncomeRanges" AS ENUM ('< Rp 500.000', 'Rp 500.000 – Rp 1.000.000', 'Rp 1.000.001 – Rp 2.000.000', 'Rp 2.000.001 – Rp 3.000.000', 'Rp 3.000.001 – Rp 5.000.000', '> Rp 5.000.000');

-- AlterTable
ALTER TABLE "student"."parents" DROP COLUMN "income_per_month",
ADD COLUMN     "income_per_month" "student"."ParentIncomeRanges" NOT NULL;
