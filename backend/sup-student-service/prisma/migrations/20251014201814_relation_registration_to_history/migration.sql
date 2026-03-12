-- AddForeignKey
ALTER TABLE "student"."student_registration_history" ADD CONSTRAINT "fk_history_registration" FOREIGN KEY ("student_id") REFERENCES "student"."student_registrations"("student_id") ON DELETE RESTRICT ON UPDATE CASCADE;
