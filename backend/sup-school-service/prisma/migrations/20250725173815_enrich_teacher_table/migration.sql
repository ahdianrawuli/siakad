/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `teacher_user_mast` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `birth_date` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `birth_place` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `education_level` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `employment_status` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gender` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `join_date` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `major` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `marital_status` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nik` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nuptk` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `religion` to the `teacher_user_mast` table without a default value. This is not possible if the table is not empty.
  - Made the column `full_name` on table `teacher_user_mast` required. This step will fail if there are existing NULL values in that column.
  - Made the column `address` on table `teacher_user_mast` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "Religion" AS ENUM ('ISLAM', 'KRISTEN', 'KATOLIK', 'HINDU', 'BUDDHA', 'KONGHUCU', 'OTHER');

-- CreateEnum
CREATE TYPE "MaritalStatus" AS ENUM ('BELUM_MENIKAH', 'MENIKAH', 'CERAI_HIDUP', 'CERAI_MATI');

-- CreateEnum
CREATE TYPE "EducationLevel" AS ENUM ('SD', 'SMP', 'SMA', 'D1', 'D2', 'D3', 'D4', 'S1', 'S2', 'S3');

-- AlterTable
ALTER TABLE "teacher_user_mast" ADD COLUMN     "birth_date" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "birth_place" TEXT NOT NULL,
ADD COLUMN     "education_level" "EducationLevel" NOT NULL,
ADD COLUMN     "email" TEXT,
ADD COLUMN     "employment_status" TEXT NOT NULL,
ADD COLUMN     "end_date" TIMESTAMP(3),
ADD COLUMN     "gender" TEXT NOT NULL,
ADD COLUMN     "join_date" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "major" TEXT NOT NULL,
ADD COLUMN     "marital_status" "MaritalStatus" NOT NULL,
ADD COLUMN     "nik" TEXT NOT NULL,
ADD COLUMN     "nuptk" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "photo_url" TEXT,
ADD COLUMN     "religion" "Religion" NOT NULL,
ADD COLUMN     "status" "StaffStatus" NOT NULL DEFAULT 'INACTIVE',
ALTER COLUMN "full_name" SET NOT NULL,
ALTER COLUMN "address" SET NOT NULL,
ALTER COLUMN "address" SET DATA TYPE TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "teacher_user_mast_email_key" ON "teacher_user_mast"("email");
