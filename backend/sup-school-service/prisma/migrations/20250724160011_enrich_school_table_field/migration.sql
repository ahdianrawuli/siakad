/*
  Warnings:

  - Added the required column `email` to the `foundation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone_primary` to the `foundation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `address` to the `school_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `school_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `level` to the `school_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `npsn` to the `school_mast` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone_primary` to the `school_mast` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "SchoolLevel" AS ENUM ('TK', 'SD', 'SMP', 'SMA');

-- AlterTable
ALTER TABLE "foundation" ADD COLUMN     "contact_name" TEXT,
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "phone_primary" TEXT NOT NULL,
ADD COLUMN     "phone_secondary" TEXT;

-- AlterTable
ALTER TABLE "school_mast" ADD COLUMN     "address" TEXT NOT NULL,
ADD COLUMN     "city" TEXT,
ADD COLUMN     "district" TEXT,
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "level" "SchoolLevel" NOT NULL,
ADD COLUMN     "logo" TEXT,
ADD COLUMN     "npsn" TEXT NOT NULL,
ADD COLUMN     "phone_primary" TEXT NOT NULL,
ADD COLUMN     "phone_secondary" TEXT,
ADD COLUMN     "postal_code" TEXT,
ADD COLUMN     "province" TEXT,
ADD COLUMN     "village" TEXT;
