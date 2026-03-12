-- CreateEnum
CREATE TYPE "student"."RegistrationApprovalStatuses" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "student"."student_registration_approval" (
    "id" SERIAL NOT NULL,
    "student_id" TEXT NOT NULL,
    "decree" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "student"."RegistrationApprovalStatuses" NOT NULL,

    CONSTRAINT "student_registration_approval_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "student_registration_approval_student_id_key" ON "student"."student_registration_approval"("student_id");

-- AddForeignKey
ALTER TABLE "student"."student_registration_approval" ADD CONSTRAINT "student_registration_approval_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
