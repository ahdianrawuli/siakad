-- AlterTable
ALTER TABLE "student"."student_registrations" ADD COLUMN     "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_by" TEXT;
