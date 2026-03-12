/*
  Warnings:

  - Added the required column `order` to the `extracurriculars` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "extracurriculars" ADD COLUMN     "order" INTEGER NOT NULL;
