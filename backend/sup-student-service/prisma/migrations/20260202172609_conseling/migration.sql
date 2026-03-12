-- CreateEnum
CREATE TYPE "ConselingStatus" AS ENUM ('REQUESTED', 'REJECTED', 'SCHEDULED', 'CLOSED');

-- CreateEnum
CREATE TYPE "ConselingCategory" AS ENUM ('AKADEMIK', 'PERILAKU', 'SOSIAL', 'MENTAL', 'KARIR', 'LAINNYA');

-- CreateTable
CREATE TABLE "conselings" (
    "id" UUID NOT NULL,
    "student_id" TEXT NOT NULL,
    "conselor_id" TEXT NOT NULL,
    "category" "ConselingCategory" NOT NULL,
    "date" TIMESTAMP(6) NOT NULL,
    "problem" TEXT NOT NULL,
    "status" "ConselingStatus" NOT NULL DEFAULT 'REQUESTED',
    "reject_reason" TEXT,
    "notes" TEXT,
    "action_plan" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "conselings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "conselings_student_id_status_idx" ON "conselings"("student_id", "status");

-- CreateIndex
CREATE INDEX "conselings_conselor_id_status_idx" ON "conselings"("conselor_id", "status");

-- CreateIndex
CREATE INDEX "conselings_category_idx" ON "conselings"("category");

-- AddForeignKey
ALTER TABLE "conselings" ADD CONSTRAINT "conselings_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
