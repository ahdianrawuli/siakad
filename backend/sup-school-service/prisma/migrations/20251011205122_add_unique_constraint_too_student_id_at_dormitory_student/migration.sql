/*
  Warnings:

  - A unique constraint covering the columns `[student_id]` on the table `dormitory_room_students` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "dormitory_room_students_student_id_key" ON "dormitory_room_students"("student_id");
