/*
  Warnings:

  - You are about to drop the column `grade` on the `student_class` table. All the data in the column will be lost.
  - You are about to drop the column `program_study` on the `student_class` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "student_class" DROP COLUMN "grade",
DROP COLUMN "program_study",
ADD COLUMN     "class_grade" INTEGER,
ADD COLUMN     "class_name" TEXT,
ADD COLUMN     "class_program_study" TEXT;
