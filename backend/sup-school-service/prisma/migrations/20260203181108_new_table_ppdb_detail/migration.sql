-- CreateTable
CREATE TABLE "school"."ppdb_detail" (
    "id" TEXT NOT NULL,
    "ppdb_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "start_period" TEXT NOT NULL,
    "end_period" TEXT NOT NULL,
    "admission_test" JSONB NOT NULL,

    CONSTRAINT "ppdb_detail_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "school"."ppdb_detail" ADD CONSTRAINT "ppdb_detail_ppdb_id_fkey" FOREIGN KEY ("ppdb_id") REFERENCES "school"."ppdb"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
