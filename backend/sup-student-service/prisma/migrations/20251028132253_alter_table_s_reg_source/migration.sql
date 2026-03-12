-- CreateEnum
CREATE TYPE "student"."SRegSources" AS ENUM ('INSTAGRAM', 'FACEBOOK', 'YOUTUBE', 'TIKTOK', 'WEBSITE', 'WHATSAPP', 'BROSUR', 'BALIHO SPANDUK', 'ALUMNI', 'KELUARGA SANTRI', 'LAINNYA');

-- AlterTable
ALTER TABLE "student"."student_registrations" ADD COLUMN     "source" "student"."SRegSources";
