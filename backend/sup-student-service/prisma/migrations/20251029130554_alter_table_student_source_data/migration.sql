-- CreateEnum
CREATE TYPE "student"."StudentSourceData" AS ENUM ('MANUAL', 'REGISTRATION');

-- AlterTable
ALTER TABLE "student"."students" ADD COLUMN     "source_data" "student"."StudentSourceData" NOT NULL DEFAULT 'REGISTRATION';
