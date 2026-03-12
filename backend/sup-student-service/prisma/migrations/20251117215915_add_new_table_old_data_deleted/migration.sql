-- CreateTable
CREATE TABLE "student"."old_data_deleted" (
    "id" SERIAL NOT NULL,
    "channel" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "deleted_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted_by" TEXT NOT NULL,

    CONSTRAINT "old_data_deleted_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "old_data_deleted_channel_idx" ON "student"."old_data_deleted"("channel");
