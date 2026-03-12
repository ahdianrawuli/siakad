-- AddForeignKey
ALTER TABLE "users"."school_fcm_tokens" ADD CONSTRAINT "school_fcm_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
