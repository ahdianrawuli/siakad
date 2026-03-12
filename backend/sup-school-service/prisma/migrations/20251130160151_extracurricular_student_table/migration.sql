-- CreateTable
CREATE TABLE "student_extracurricular" (
    "id" SERIAL NOT NULL,
    "student_id" TEXT NOT NULL,
    "student_class" TEXT,
    "student_name" TEXT,
    "student_nisn" TEXT,
    "student_nis" TEXT,
    "extracurricular_id" UUID NOT NULL,
    "join_date" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,

    CONSTRAINT "student_extracurricular_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "student_extracurricular_extracurricular_id_idx" ON "student_extracurricular"("extracurricular_id");

-- CreateIndex
CREATE INDEX "student_extracurricular_student_id_idx" ON "student_extracurricular"("student_id");

-- AddForeignKey
ALTER TABLE "student_extracurricular" ADD CONSTRAINT "student_extracurricular_extracurricular_id_fkey" FOREIGN KEY ("extracurricular_id") REFERENCES "extracurriculars"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
