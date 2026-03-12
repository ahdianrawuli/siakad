-- CreateEnum
CREATE TYPE "payment"."InvoiceStatus" AS ENUM ('WAITING_PAYMENT', 'WAITING_VALIDATION', 'VALIDATION_FAILED', 'PAID', 'CANCELLED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "payment"."PaymentMethod" AS ENUM ('CASH', 'BANK_TRANSFER');

-- CreateTable
CREATE TABLE "payment"."payment_types" (
    "id" UUID NOT NULL,
    "school_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "payment_types_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment"."invoices" (
    "id" UUID NOT NULL,
    "invoice_number" TEXT NOT NULL,
    "student_id" UUID NOT NULL,
    "issue_date" TIMESTAMP NOT NULL,
    "due_date" TIMESTAMP,
    "status" "payment"."InvoiceStatus" NOT NULL DEFAULT 'WAITING_PAYMENT',
    "paid_at" TIMESTAMP,
    "payment_method" "payment"."PaymentMethod" NOT NULL,
    "transaction_ref" TEXT,
    "total_amount" INTEGER NOT NULL,
    "payment_type_id" UUID,
    "description" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "invoices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment"."payment_proof" (
    "id" UUID NOT NULL,
    "invoice_id" UUID NOT NULL,
    "payment_proof" TEXT,
    "payment_info" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,

    CONSTRAINT "payment_proof_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment"."payment_histories" (
    "id" SERIAL NOT NULL,
    "invoice_id" UUID NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "title" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "payment_histories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "payment_proof_invoice_id_key" ON "payment"."payment_proof"("invoice_id");

-- AddForeignKey
ALTER TABLE "payment"."invoices" ADD CONSTRAINT "invoices_payment_type_id_fkey" FOREIGN KEY ("payment_type_id") REFERENCES "payment"."payment_types"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment"."payment_proof" ADD CONSTRAINT "payment_proof_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "payment"."invoices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payment"."payment_histories" ADD CONSTRAINT "payment_histories_invoice_id_fkey" FOREIGN KEY ("invoice_id") REFERENCES "payment"."invoices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
