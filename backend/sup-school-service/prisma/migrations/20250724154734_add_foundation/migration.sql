/*
  Warnings:

  - A unique constraint covering the columns `[school_id]` on the table `school_profile` will be added. If there are existing duplicate values, this will fail.
  - Made the column `school_id` on table `school_profile` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "FoundationStatus" AS ENUM ('INACTIVE', 'ACTIVE', 'EXPIRED');

-- AlterTable
ALTER TABLE "school_mast" ADD COLUMN     "foundation_id" UUID;

-- AlterTable
ALTER TABLE "school_profile" ALTER COLUMN "school_id" SET NOT NULL;

-- CreateTable
CREATE TABLE "foundation" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "status" "FoundationStatus" NOT NULL DEFAULT 'INACTIVE',
    "subs_expired_at" TIMESTAMP(6),
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "foundation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "school_profile_school_id_key" ON "school_profile"("school_id");

-- AddForeignKey
ALTER TABLE "school_mast" ADD CONSTRAINT "school_mast_foundation_id_fkey" FOREIGN KEY ("foundation_id") REFERENCES "foundation"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "school_profile" ADD CONSTRAINT "school_profile_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "school_scheduled" ADD CONSTRAINT "school_scheduled_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "teacher_user_mast" ADD CONSTRAINT "teacher_user_mast_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;
