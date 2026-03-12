-- CreateTable
CREATE TABLE "extracurriculars" (
    "id" UUID NOT NULL,
    "school_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "images" TEXT NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "extracurriculars_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "extracurriculars_school_id_idx" ON "extracurriculars"("school_id");

-- AddForeignKey
ALTER TABLE "extracurriculars" ADD CONSTRAINT "extracurriculars_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
