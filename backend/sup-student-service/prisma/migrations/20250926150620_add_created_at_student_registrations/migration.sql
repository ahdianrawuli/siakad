-- CreateEnum
CREATE TYPE "student"."StudentViolationStatus" AS ENUM ('INDICATED', 'INVESTIGATING', 'DISMISSED', 'PROVEN_GUILTY');

-- CreateEnum
CREATE TYPE "student"."ViolationCategory" AS ENUM ('RINGAN', 'SEDANG', 'BERAT');

-- CreateEnum
CREATE TYPE "student"."Gender" AS ENUM ('LAKI-LAKI', 'PEREMPUAN');

-- CreateEnum
CREATE TYPE "student"."Religion" AS ENUM ('ISLAM', 'PROTESTAN', 'KATOLIK', 'HINDU', 'BUDDHA', 'KONGHUCU');

-- CreateEnum
CREATE TYPE "student"."StudentStatus" AS ENUM ('REGISTERED', 'ACTIVE', 'GRADUATED', 'TRANSFERRED', 'DROPPED');

-- CreateEnum
CREATE TYPE "student"."StudentRegisterStatus" AS ENUM ('REGISTER', 'WAITING PAYMENT', 'WAITING PAYMENT VALIDATION', 'STUDENT VALIDATION', 'SUCCESS', 'CANCELLED');

-- CreateEnum
CREATE TYPE "student"."StudentClassStatusEnum" AS ENUM ('PLANNED', 'ACTIVE', 'TRANSFERRED', 'GRADUATED');

-- CreateEnum
CREATE TYPE "student"."GuardianRelationshipType" AS ENUM ('FATHER', 'MOTHER', 'SIBLING', 'UNCLE', 'AUNT', 'GRANDFATHER', 'GRANDMOTHER', 'OTHER');

-- CreateEnum
CREATE TYPE "student"."Education" AS ENUM ('SD', 'SMP', 'SMA', 'D1', 'D2', 'D3', 'S1', 'S2', 'S3');

-- CreateEnum
CREATE TYPE "student"."DocumentType" AS ENUM ('KTP', 'KK', 'NISN');

-- CreateTable
CREATE TABLE "student"."students" (
    "id" TEXT NOT NULL,
    "nik" TEXT,
    "no_kk" TEXT,
    "nisn" TEXT NOT NULL,
    "phone_number" TEXT,
    "photo" TEXT,
    "gender" "student"."Gender",
    "name" TEXT NOT NULL,
    "date_of_birth" TEXT NOT NULL,
    "place_of_birth" TEXT NOT NULL,
    "birth_order" INTEGER,
    "number_of_siblings" INTEGER,
    "siblings_student" JSONB,
    "address" TEXT NOT NULL,
    "province" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "village" TEXT,
    "postal_code" TEXT NOT NULL,
    "email" TEXT,
    "religion" "student"."Religion" NOT NULL,
    "school_id" TEXT NOT NULL,
    "school_origin" TEXT,
    "school_origin_npsn" TEXT,
    "status" "student"."StudentStatus" NOT NULL,
    "entry_year" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."student_class" (
    "id" SERIAL NOT NULL,
    "student_id" TEXT NOT NULL,
    "class_id" TEXT NOT NULL,
    "status" "student"."StudentClassStatusEnum" NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL,
    "created_by" TEXT NOT NULL,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "student_class_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."student_registrations" (
    "id" SERIAL NOT NULL,
    "reg_id" INTEGER NOT NULL,
    "registration_number" TEXT NOT NULL,
    "school_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "registration_path" TEXT NOT NULL,
    "test_location" TEXT NOT NULL,
    "ppdb_info" JSONB,
    "admission_exam_info" JSONB,
    "admission_exam_card" TEXT,
    "status" "student"."StudentRegisterStatus" NOT NULL DEFAULT 'REGISTER',

    CONSTRAINT "student_registrations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."parents" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nik" TEXT NOT NULL,
    "gender" "student"."Gender",
    "job" TEXT NOT NULL,
    "income_per_month" INTEGER NOT NULL DEFAULT 0,
    "education" "student"."Education" NOT NULL,
    "phone_number" TEXT NOT NULL,
    "phone_number_sec" TEXT,
    "date_of_birth" TEXT,
    "place_of_birth" TEXT,
    "address" TEXT NOT NULL,
    "province" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "village" TEXT,
    "postal_code" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "parents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."student_guardian" (
    "id" TEXT NOT NULL,
    "parent_id" TEXT NOT NULL,
    "student_id" TEXT NOT NULL,
    "relationship" "student"."GuardianRelationshipType" NOT NULL,
    "relationship_title" TEXT,
    "is_guardian" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "student_guardian_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."student_registration_history" (
    "id" SERIAL NOT NULL,
    "student_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,

    CONSTRAINT "student_registration_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."violation_master" (
    "id" UUID NOT NULL,
    "school_id" UUID NOT NULL,
    "code" VARCHAR(20) NOT NULL,
    "category" "student"."ViolationCategory" NOT NULL DEFAULT 'RINGAN',
    "description" TEXT NOT NULL,
    "point" INTEGER NOT NULL,
    "recommendation_sanction" TEXT,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "violation_master_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."student_violation" (
    "id" SERIAL NOT NULL,
    "student_id" TEXT NOT NULL,
    "violation_id" UUID NOT NULL,
    "committed_at" TIMESTAMP(6),
    "sanction" TEXT NOT NULL,
    "sanction_effective_date" DATE,
    "sanction_end_date" DATE,
    "status" "student"."StudentViolationStatus" NOT NULL DEFAULT 'INDICATED',
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_by" TEXT,
    "deleted_at" TIMESTAMP(6),
    "deleted_by" TEXT,

    CONSTRAINT "student_violation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student"."student_document" (
    "id" SERIAL NOT NULL,
    "student_id" TEXT NOT NULL,
    "type" "student"."DocumentType" NOT NULL,
    "url" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "student_document_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "students_name_deleted_at_idx" ON "student"."students"("name", "deleted_at");

-- CreateIndex
CREATE INDEX "students_nisn_deleted_at_idx" ON "student"."students"("nisn", "deleted_at");

-- CreateIndex
CREATE INDEX "students_name_idx" ON "student"."students"("name");

-- CreateIndex
CREATE INDEX "students_nisn_idx" ON "student"."students"("nisn");

-- CreateIndex
CREATE INDEX "students_school_id_idx" ON "student"."students"("school_id");

-- CreateIndex
CREATE UNIQUE INDEX "student_registrations_student_id_key" ON "student"."student_registrations"("student_id");

-- CreateIndex
CREATE INDEX "student_registrations_id_idx" ON "student"."student_registrations"("id");

-- CreateIndex
CREATE INDEX "student_registrations_school_id_idx" ON "student"."student_registrations"("school_id");

-- CreateIndex
CREATE INDEX "student_registrations_student_id_idx" ON "student"."student_registrations"("student_id");

-- CreateIndex
CREATE INDEX "student_registrations_school_id_student_id_idx" ON "student"."student_registrations"("school_id", "student_id");

-- CreateIndex
CREATE INDEX "student_registrations_registration_path_idx" ON "student"."student_registrations"("registration_path");

-- CreateIndex
CREATE INDEX "student_registrations_test_location_idx" ON "student"."student_registrations"("test_location");

-- CreateIndex
CREATE INDEX "student_document_id_idx" ON "student"."student_document"("id");

-- CreateIndex
CREATE INDEX "student_document_student_id_idx" ON "student"."student_document"("student_id");

-- CreateIndex
CREATE INDEX "student_document_type_idx" ON "student"."student_document"("type");

-- AddForeignKey
ALTER TABLE "student"."student_class" ADD CONSTRAINT "student_class_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student"."student_registrations" ADD CONSTRAINT "student_registrations_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student"."student_guardian" ADD CONSTRAINT "student_guardian_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "student"."parents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student"."student_guardian" ADD CONSTRAINT "student_guardian_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student"."student_registration_history" ADD CONSTRAINT "student_registration_history_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student"."student_violation" ADD CONSTRAINT "student_violation_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student"."student_violation" ADD CONSTRAINT "student_violation_violation_id_fkey" FOREIGN KEY ("violation_id") REFERENCES "student"."violation_master"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "student"."student_document" ADD CONSTRAINT "student_document_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "student"."student_registrations"("student_id") ON DELETE RESTRICT ON UPDATE CASCADE;
