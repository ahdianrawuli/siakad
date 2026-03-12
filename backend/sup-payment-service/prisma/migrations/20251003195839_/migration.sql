/*
  Warnings:

  - Added the required column `va_number` to the `virtual_account` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "payment"."virtual_account" ADD COLUMN     "va_number" TEXT NOT NULL;
