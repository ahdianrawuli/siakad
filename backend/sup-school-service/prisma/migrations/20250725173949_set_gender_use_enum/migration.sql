/*
  Warnings:

  - Changed the type of `gender` on the `teacher_user_mast` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "teacher_user_mast" DROP COLUMN "gender",
ADD COLUMN     "gender" "Gender" NOT NULL;
