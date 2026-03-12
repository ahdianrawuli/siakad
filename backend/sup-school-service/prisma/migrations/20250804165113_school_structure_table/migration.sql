-- AlterTable
ALTER TABLE "staff" ADD COLUMN     "nip" TEXT;

-- AlterTable
ALTER TABLE "teacher_user_mast" ADD COLUMN     "nip" TEXT;

-- CreateTable
CREATE TABLE "school_structure" (
    "id" TEXT NOT NULL,
    "school_id" UUID NOT NULL,
    "parent_id" TEXT,
    "title" TEXT NOT NULL,
    "teacher_id" UUID,
    "staff_id" UUID,
    "description" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "school_structure_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "school_structure_school_id_idx" ON "school_structure"("school_id");

-- CreateIndex
CREATE INDEX "school_structure_parent_id_idx" ON "school_structure"("parent_id");

-- AddForeignKey
ALTER TABLE "school_structure" ADD CONSTRAINT "school_structure_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "school_structure" ADD CONSTRAINT "school_structure_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "school_structure"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "school_structure" ADD CONSTRAINT "school_structure_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES "teacher_user_mast"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "school_structure" ADD CONSTRAINT "school_structure_staff_id_fkey" FOREIGN KEY ("staff_id") REFERENCES "staff"("id") ON DELETE SET NULL ON UPDATE CASCADE;
