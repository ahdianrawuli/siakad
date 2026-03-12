/*
  Warnings:

  - A unique constraint covering the columns `[invoice_number]` on the table `invoices` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[order_id]` on the table `virtual_account` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "invoices_invoice_number_key" ON "payment"."invoices"("invoice_number");

-- CreateIndex
CREATE UNIQUE INDEX "virtual_account_order_id_key" ON "payment"."virtual_account"("order_id");

-- AddForeignKey
ALTER TABLE "payment"."virtual_account" ADD CONSTRAINT "virtual_account_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "payment"."invoices"("invoice_number") ON DELETE RESTRICT ON UPDATE CASCADE;
