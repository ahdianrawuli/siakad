-- CreateEnum
CREATE TYPE "PpdbStatus" AS ENUM ('DRAFT', 'ACTIVE', 'ENDED', 'CLOSED', 'CANCELLED');

-- CreateTable
CREATE TABLE "ppdb" (
    "id" TEXT NOT NULL,
    "school_id" UUID NOT NULL,
    "academic_year" TEXT NOT NULL,
    "admission_round" JSONB NOT NULL,
    "status" "PpdbStatus" NOT NULL DEFAULT 'DRAFT',
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "ppdb_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ppdb" ADD CONSTRAINT "ppdb_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
