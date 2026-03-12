/*
  Warnings:

  - Added the required column `student_id` to the `virtual_account` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "payment"."virtual_account" ADD COLUMN     "student_id" TEXT NOT NULL;
