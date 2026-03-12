/*
  Warnings:

  - A unique constraint covering the columns `[school_id,user_id]` on the table `school_fcm_tokens` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "school_fcm_tokens_school_id_user_id_key" ON "users"."school_fcm_tokens"("school_id", "user_id");
