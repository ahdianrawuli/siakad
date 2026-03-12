/*
  Warnings:

  - You are about to drop the `ppdb_detail` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "school"."ppdb_detail" DROP CONSTRAINT "ppdb_detail_ppdb_id_fkey";

-- DropTable
DROP TABLE "school"."ppdb_detail";

-- CreateTable
CREATE TABLE "school"."ppdb_period" (
    "id" TEXT NOT NULL,
    "ppdb_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "price" TEXT NOT NULL,
    "start_period" TEXT NOT NULL,
    "end_period" TEXT NOT NULL,
    "admission_test" JSONB NOT NULL,

    CONSTRAINT "ppdb_period_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "school"."ppdb_period" ADD CONSTRAINT "ppdb_period_ppdb_id_fkey" FOREIGN KEY ("ppdb_id") REFERENCES "school"."ppdb"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
