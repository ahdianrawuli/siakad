-- CreateEnum
CREATE TYPE "StudentAchievementStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

-- CreateEnum
CREATE TYPE "StudentAchievementCategory" AS ENUM ('ACADEMIC', 'NON_ACADEMIC', 'OTHER');

-- CreateEnum
CREATE TYPE "StudentAchievementLevel" AS ENUM ('SCHOOL', 'DISTRICT', 'PROVINCE', 'NATIONAL', 'INTERNATIONAL', 'OTHER');

-- CreateTable
CREATE TABLE "student_achievements" (
    "id" UUID NOT NULL,
    "student_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "date" TIMESTAMP(6) NOT NULL,
    "category" "StudentAchievementCategory" NOT NULL DEFAULT 'OTHER',
    "field" TEXT,
    "level" "StudentAchievementLevel" NOT NULL DEFAULT 'OTHER',
    "rank" INTEGER,
    "organizer" TEXT,
    "description" TEXT,
    "evidence" TEXT,
    "status" "StudentAchievementStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "student_achievements_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "student_achievements_student_id_idx" ON "student_achievements"("student_id");

-- CreateIndex
CREATE INDEX "student_achievements_student_id_title_field_description_idx" ON "student_achievements"("student_id", "title", "field", "description");
