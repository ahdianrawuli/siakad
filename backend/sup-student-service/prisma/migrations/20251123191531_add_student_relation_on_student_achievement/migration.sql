-- AlterTable
ALTER TABLE "student_achievements" ALTER COLUMN "student_id" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "student_achievements" ADD CONSTRAINT "student_achievements_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
