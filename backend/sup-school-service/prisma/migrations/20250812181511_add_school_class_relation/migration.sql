-- AddForeignKey
ALTER TABLE "class_mast" ADD CONSTRAINT "class_mast_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;
