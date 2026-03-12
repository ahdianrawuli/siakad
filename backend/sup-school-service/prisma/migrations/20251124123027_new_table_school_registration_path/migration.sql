-- CreateTable
CREATE TABLE "school"."school_registration_path" (
    "id" SERIAL NOT NULL,
    "school_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "school_registration_path_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "school"."school_registration_path" ADD CONSTRAINT "school_registration_path_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school"."school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
