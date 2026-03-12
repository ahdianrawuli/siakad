/*
  Warnings:

  - A unique constraint covering the columns `[spp_bill_id]` on the table `payment_proof` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "payment"."payment_proof" DROP CONSTRAINT "payment_proof_invoice_id_fkey";

-- AlterTable
ALTER TABLE "payment"."payment_proof" ADD COLUMN     "spp_bill_id" UUID,
ALTER COLUMN "invoice_id" DROP NOT NULL;

-- CreateTable
CREATE TABLE "payment"."spp_fees" (
    "id" UUID NOT NULL,
    "school_id" UUID NOT NULL,
    "academic_year" TEXT NOT NULL,
    "program_study" TEXT,
    "grade" INTEGER NOT NULL,
    "fee" INTEGER NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "spp_fees_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment"."spp_bills" (
    "id" UUID NOT NULL,
    "student_id" TEXT NOT NULL,
    "spp_fee_id" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "due_date" TIMESTAMP(6) NOT NULL,
    "is_paid" BOOLEAN NOT NULL DEFAULT false,
    "paid_at" TIMESTAMP(6) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,

    CONSTRAINT "spp_bills_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "payment_proof_spp_bill_id_key" ON "payment"."payment_proof"("spp_bill_id");

-- AddForeignKey
ALTER TABLE "payment"."payment_proof" ADD CONSTRAINT "payment_proof_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "payment"."invoices"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment"."payment_proof" ADD CONSTRAINT "payment_proof_spp_bill_id_fkey" FOREIGN KEY ("spp_bill_id") REFERENCES "payment"."spp_bills"("id") ON DELETE SET NULL ON UPDATE CASCADE;
