/*
  Warnings:

  - Added the required column `school_id` to the `dormitories` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "dormitories" ADD COLUMN     "school_id" UUID NOT NULL;

-- AddForeignKey
ALTER TABLE "dormitories" ADD CONSTRAINT "dormitories_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
