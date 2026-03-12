-- CreateTable
CREATE TABLE "class_homeroom" (
    "id" UUID NOT NULL,
    "teacher_id" UUID NOT NULL,
    "class_id" UUID NOT NULL,
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "class_homeroom_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "class_homeroom" ADD CONSTRAINT "class_homeroom_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES "teacher_user_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "class_homeroom" ADD CONSTRAINT "class_homeroom_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES "class_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
