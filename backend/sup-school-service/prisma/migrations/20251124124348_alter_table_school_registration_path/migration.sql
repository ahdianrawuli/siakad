-- CreateEnum
CREATE TYPE "school"."SchoolRegistrationPathStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- AlterTable
ALTER TABLE "school"."school_registration_path" ADD COLUMN     "status" "school"."SchoolRegistrationPathStatus" NOT NULL DEFAULT 'ACTIVE';
