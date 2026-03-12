/*
  Warnings:

  - The values [PEGAWAI_SWASTA,BURUH_PABRIK,PARUH_WAKTU,IBU_RUMAH_TANGGA] on the enum `Occupations` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "student"."Occupations_new" AS ENUM ('GURU', 'DOKTER', 'PETANI', 'NELAYAN', 'PETERNAK', 'PNS', 'PEGAWAI SWASTA', 'PEDAGANG', 'BURUH PABRIK', 'TNI', 'POLRI', 'PARUH WAKTU', 'IBU RUMAH TANGGA', 'LAINNYA');
ALTER TABLE "student"."parents" ALTER COLUMN "job" TYPE "student"."Occupations_new" USING ("job"::text::"student"."Occupations_new");
ALTER TYPE "student"."Occupations" RENAME TO "Occupations_old";
ALTER TYPE "student"."Occupations_new" RENAME TO "Occupations";
DROP TYPE "student"."Occupations_old";
COMMIT;
