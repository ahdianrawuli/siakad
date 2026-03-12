/*
  Warnings:

  - Added the required column `notes` to the `student_registration_approval` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "student"."student_registration_approval" ADD COLUMN     "notes" TEXT NOT NULL;
