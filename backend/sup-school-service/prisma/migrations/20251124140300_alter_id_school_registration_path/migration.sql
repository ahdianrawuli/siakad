/*
  Warnings:

  - The primary key for the `school_registration_path` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Changed the type of `id` on the `school_registration_path` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "school"."school_registration_path" DROP CONSTRAINT "school_registration_path_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ADD CONSTRAINT "school_registration_path_pkey" PRIMARY KEY ("id");
