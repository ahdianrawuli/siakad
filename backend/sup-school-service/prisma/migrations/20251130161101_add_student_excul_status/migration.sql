-- CreateEnum
CREATE TYPE "StudentExtracurricullarStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- AlterTable
ALTER TABLE "student_extracurricular" ADD COLUMN     "status" "StudentExtracurricullarStatus" NOT NULL DEFAULT 'ACTIVE';
