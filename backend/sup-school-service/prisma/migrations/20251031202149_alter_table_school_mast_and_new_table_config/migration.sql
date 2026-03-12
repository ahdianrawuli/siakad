-- AlterTable
ALTER TABLE "school"."school_mast" ADD COLUMN     "school_code" TEXT;

-- CreateTable
CREATE TABLE "school"."school_config" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "value" JSONB,

    CONSTRAINT "school_config_pkey" PRIMARY KEY ("id")
);
