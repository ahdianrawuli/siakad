/*
  Warnings:

  - You are about to drop the `SchoolFcmToken` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "users"."SchoolFcmToken";

-- CreateTable
CREATE TABLE "users"."school_fcm_tokens" (
    "id" TEXT NOT NULL,
    "school_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "school_fcm_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "school_fcm_tokens_token_key" ON "users"."school_fcm_tokens"("token");

-- CreateIndex
CREATE INDEX "school_fcm_tokens_school_id_idx" ON "users"."school_fcm_tokens"("school_id");
