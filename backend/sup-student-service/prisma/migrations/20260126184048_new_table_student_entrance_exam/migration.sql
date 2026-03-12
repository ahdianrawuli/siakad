-- CreateTable
CREATE TABLE "student"."student_entrance_exam" (
    "id" SERIAL NOT NULL,
    "student_id" TEXT NOT NULL,
    "criteria" TEXT NOT NULL,
    "va_number" TEXT NOT NULL,
    "first_payment" TEXT NOT NULL,
    "second_payment" TEXT NOT NULL,

    CONSTRAINT "student_entrance_exam_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "student_entrance_exam_student_id_key" ON "student"."student_entrance_exam"("student_id");

-- AddForeignKey
ALTER TABLE "student"."student_entrance_exam" ADD CONSTRAINT "student_entrance_exam_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
