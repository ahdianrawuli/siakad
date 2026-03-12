/*
  Warnings:

  - Changed the type of `entity_id` on the `users` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "entity_id",
ADD COLUMN     "entity_id" UUID NOT NULL;
