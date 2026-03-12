/*
  Warnings:

  - Changed the type of `job` on the `parents` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "student"."Occupations" AS ENUM ('GURU', 'DOKTER', 'PETANI', 'NELAYAN', 'PETERNAK', 'PNS', 'PEGAWAI_SWASTA', 'PEDAGANG', 'BURUH_PABRIK', 'TNI', 'POLRI', 'PARUH_WAKTU', 'IBU_RUMAH_TANGGA', 'LAINNYA');

-- AlterTable
ALTER TABLE "student"."parents" DROP COLUMN "job",
ADD COLUMN     "job" "student"."Occupations" NOT NULL;
