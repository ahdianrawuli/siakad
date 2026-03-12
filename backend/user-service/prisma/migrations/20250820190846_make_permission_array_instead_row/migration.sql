/*
  Warnings:

  - Changed the type of `action` on the `role_permissions` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "role_permissions" DROP COLUMN "action",
ADD COLUMN     "action" JSONB NOT NULL;
