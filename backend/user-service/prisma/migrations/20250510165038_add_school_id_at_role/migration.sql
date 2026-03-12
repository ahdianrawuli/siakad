-- AlterTable
ALTER TABLE "roles" ADD COLUMN     "school_id" TEXT;

-- AlterTable
ALTER TABLE "users" ALTER COLUMN "school_id" DROP NOT NULL,
ALTER COLUMN "school_id" SET DATA TYPE TEXT;
