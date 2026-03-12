-- CreateTable
CREATE TABLE "school_facility" (
    "id" SERIAL NOT NULL,
    "school_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "school_facility_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "school_facility" ADD CONSTRAINT "school_facility_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
