/*
  Warnings:

  - Added the required column `school_id` to the `invoices` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "payment"."invoices" ADD COLUMN     "school_id" UUID NOT NULL;
