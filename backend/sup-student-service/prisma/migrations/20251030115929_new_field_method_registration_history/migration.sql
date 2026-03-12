-- CreateEnum
CREATE TYPE "student"."SRegHistoryMethods" AS ENUM ('REGISTRATION', 'VALIDATION', 'APPROVAL');

-- AlterTable
ALTER TABLE "student"."student_registration_history" ADD COLUMN     "method" "student"."SRegHistoryMethods";
