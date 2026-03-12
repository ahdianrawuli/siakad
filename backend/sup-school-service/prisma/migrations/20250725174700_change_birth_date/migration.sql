/*
  Warnings:

  - You are about to drop the column `dob` on the `teacher_user_mast` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "teacher_user_mast" DROP COLUMN "dob",
ALTER COLUMN "birth_date" SET DATA TYPE DATE;
