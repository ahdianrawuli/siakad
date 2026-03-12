/*
  Warnings:

  - Changed the type of `is_document_validated` on the `student_registrations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "student"."DocumentValidateEnum" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- AlterTable
ALTER TABLE "student"."student_registrations" DROP COLUMN "is_document_validated",
ADD COLUMN     "is_document_validated" "student"."DocumentValidateEnum" NOT NULL;
