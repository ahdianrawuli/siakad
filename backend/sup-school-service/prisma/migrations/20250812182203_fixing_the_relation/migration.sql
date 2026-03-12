-- AddForeignKey
ALTER TABLE "curriculum_config_mast" ADD CONSTRAINT "curriculum_config_mast_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scheduled_class_mast" ADD CONSTRAINT "scheduled_class_mast_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES "class_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scheduled_class_mast" ADD CONSTRAINT "scheduled_class_mast_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES "teacher_user_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;
