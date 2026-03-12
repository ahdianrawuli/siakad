-- CreateTable
CREATE TABLE "payment"."virtual_account" (
    "id" SERIAL NOT NULL,
    "order_id" TEXT NOT NULL,
    "billing_type" TEXT NOT NULL,
    "client_id" TEXT NOT NULL,
    "customer_name" TEXT NOT NULL,
    "customer_phone" TEXT NOT NULL,
    "customer_email" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "trx_amount" TEXT NOT NULL,
    "trx_id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "datetime_expired" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "virtual_account_pkey" PRIMARY KEY ("id")
);
