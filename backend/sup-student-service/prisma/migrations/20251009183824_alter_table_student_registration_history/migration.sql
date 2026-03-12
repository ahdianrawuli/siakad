-- CreateEnum
CREATE TYPE "student"."SRegHistoryChannels" AS ENUM ('PAYMENT', 'STUDENT');

-- AlterTable
ALTER TABLE "student"."student_registration_history" ADD COLUMN     "channel" "student"."SRegHistoryChannels",
ADD COLUMN     "content" JSONB,
ADD COLUMN     "school_id" TEXT;
