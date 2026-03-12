/*
  Warnings:

  - A unique constraint covering the columns `[alias]` on the table `menus` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `alias` to the `menus` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "menus" ADD COLUMN     "alias" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "menus_alias_key" ON "menus"("alias");
