-- AlterTable
ALTER TABLE "extracurriculars" ALTER COLUMN "description" DROP NOT NULL,
ALTER COLUMN "images" DROP NOT NULL,
ALTER COLUMN "order" SET DEFAULT 1;
