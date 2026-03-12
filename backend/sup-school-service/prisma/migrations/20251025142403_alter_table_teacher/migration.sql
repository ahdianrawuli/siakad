/*
  Warnings:

  - You are about to drop the column `photo_url` on the `teacher_user_mast` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "school"."teacher_user_mast" DROP COLUMN "photo_url",
ADD COLUMN     "picture" TEXT;
