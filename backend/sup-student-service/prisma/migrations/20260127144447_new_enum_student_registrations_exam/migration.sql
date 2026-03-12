/*
  Warnings:

  - The values [EXAM_PASSED,EXAM_FAILED] on the enum `StudentStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- CreateEnum
CREATE TYPE "student"."StudentRegisterExamStatus" AS ENUM ('PASSED', 'FAILED');

-- AlterEnum
BEGIN;
CREATE TYPE "student"."StudentStatus_new" AS ENUM ('REGISTERED', 'ACTIVE', 'GRADUATED', 'TRANSFERRED', 'DROPPED');
ALTER TABLE "student"."students" ALTER COLUMN "status" TYPE "student"."StudentStatus_new" USING ("status"::text::"student"."StudentStatus_new");
ALTER TYPE "student"."StudentStatus" RENAME TO "StudentStatus_old";
ALTER TYPE "student"."StudentStatus_new" RENAME TO "StudentStatus";
DROP TYPE "student"."StudentStatus_old";
COMMIT;

-- AlterTable
ALTER TABLE "student"."student_registrations" ADD COLUMN     "exam_status" "student"."StudentRegisterExamStatus";
