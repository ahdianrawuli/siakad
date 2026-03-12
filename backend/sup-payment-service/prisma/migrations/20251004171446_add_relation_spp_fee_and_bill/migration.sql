/*
  Warnings:

  - Changed the type of `spp_fee_id` on the `spp_bills` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "payment"."spp_bills" DROP COLUMN "spp_fee_id",
ADD COLUMN     "spp_fee_id" UUID NOT NULL;

-- AddForeignKey
ALTER TABLE "payment"."spp_bills" ADD CONSTRAINT "spp_bills_spp_fee_id_fkey" FOREIGN KEY ("spp_fee_id") REFERENCES "payment"."spp_fees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
