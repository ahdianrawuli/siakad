/*
  Warnings:

  - You are about to drop the `class_homeroom` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[homeroom_teacher_id]` on the table `class_mast` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "class_homeroom" DROP CONSTRAINT "class_homeroom_class_id_fkey";

-- DropForeignKey
ALTER TABLE "class_homeroom" DROP CONSTRAINT "class_homeroom_teacher_id_fkey";

-- AlterTable
ALTER TABLE "class_mast" ADD COLUMN     "homeroom_teacher_id" UUID;

-- DropTable
DROP TABLE "class_homeroom";

-- CreateIndex
CREATE UNIQUE INDEX "class_mast_homeroom_teacher_id_key" ON "class_mast"("homeroom_teacher_id");

-- AddForeignKey
ALTER TABLE "class_mast" ADD CONSTRAINT "class_mast_homeroom_teacher_id_fkey" FOREIGN KEY ("homeroom_teacher_id") REFERENCES "teacher_user_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;
