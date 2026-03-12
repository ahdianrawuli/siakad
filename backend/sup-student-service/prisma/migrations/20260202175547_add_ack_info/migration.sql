/*
  Warnings:

  - You are about to drop the column `deleted_at` on the `conselings` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_by` on the `conselings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "conselings" DROP COLUMN "deleted_at",
DROP COLUMN "deleted_by",
ADD COLUMN     "ack_at" TIMESTAMP(6),
ADD COLUMN     "ack_by" TEXT;
