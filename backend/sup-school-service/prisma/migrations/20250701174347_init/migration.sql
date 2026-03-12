-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('LAKI_LAKI', 'PEREMPUAN');

-- CreateEnum
CREATE TYPE "StaffStatus" AS ENUM ('ACTIVE', 'RETIRED', 'RESIGN');

-- CreateTable
CREATE TABLE "class_mast" (
    "id" UUID NOT NULL,
    "class_name" VARCHAR,
    "class_grade" INTEGER,
    "school_id" UUID,
    "flag_active" BOOLEAN DEFAULT true,
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "class_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "curriculum_config_mast" (
    "id" UUID NOT NULL,
    "school_id" UUID,
    "curriculum_code" TEXT,
    "curriculum_desc" TEXT,
    "grade" INTEGER,
    "academic_year" TEXT,
    "curriculum_config" JSONB,
    "flag_active" BOOLEAN,
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "curriculum_config_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scheduled_class_mast" (
    "id" SERIAL NOT NULL,
    "class_id" UUID,
    "class_category" VARCHAR,
    "teacher_id" UUID,
    "subject_code" VARCHAR,
    "start_time" INTEGER,
    "end_time" INTEGER,
    "day" INTEGER,
    "flag_status" BOOLEAN,
    "created_at" TIMESTAMP(6),
    "created_by" VARCHAR,
    "updated_at" TIMESTAMP(6),
    "updated_by" VARCHAR,

    CONSTRAINT "scheduled_class_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scheduled_terms" (
    "id" UUID NOT NULL,
    "scheduled_terms_code" TEXT NOT NULL,
    "academic_year" VARCHAR,
    "start_period" TIMESTAMP(6),
    "end_period" TIMESTAMP(6),
    "holiday_period" JSONB,
    "blackout_period" JSONB,
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "scheduled_terms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "school_mast" (
    "id" UUID NOT NULL,
    "school_id" UUID,
    "school_name" TEXT,
    "school_config" JSONB,
    "flag_active" BOOLEAN,
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "school_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "school_profile" (
    "id" UUID NOT NULL,
    "school_id" UUID,
    "school_address" VARCHAR,
    "school_postal_code" VARCHAR,
    "school_province" VARCHAR,
    "school_city" VARCHAR,
    "school_district" VARCHAR,
    "school_village" VARCHAR,
    "school_npsn" VARCHAR,

    CONSTRAINT "school_profile_pk" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "school_scheduled" (
    "id" UUID NOT NULL,
    "school_id" UUID,
    "grade" INTEGER,
    "class_code" TEXT,
    "academic_year" TEXT,
    "subject_code" TEXT,
    "teacher_user_id" UUID,
    "start_time" INTEGER,
    "end_time" INTEGER,
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "school_scheduled_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "student_class_mast" (
    "id" UUID NOT NULL,
    "user_id" UUID,
    "class_id" UUID,
    "status" VARCHAR,
    "created_at" TIMESTAMP(6),
    "created_by" VARCHAR,
    "updated_at" TIMESTAMP(6),
    "updated_by" VARCHAR,

    CONSTRAINT "student_class_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subject_mast" (
    "id" UUID NOT NULL,
    "subject_code" TEXT,
    "subject_desc" TEXT,
    "subject_category" TEXT,
    "subject_data" JSONB,
    "flag_active" BOOLEAN,
    "created_at" TIMESTAMP(6),
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,
    "curriculum_code" VARCHAR,

    CONSTRAINT "subject_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "teacher_user_mast" (
    "id" UUID NOT NULL,
    "user_id" UUID,
    "school_id" UUID,
    "full_name" VARCHAR,
    "address" VARCHAR,
    "dob" DATE,
    "teacher_capacity" JSONB,
    "created_at" TIMESTAMP(6),
    "created_by" VARCHAR,
    "updated_at" TIMESTAMP(6),
    "updated_by" VARCHAR,

    CONSTRAINT "teacher_user_mast_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staff" (
    "id" SERIAL NOT NULL,
    "school_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "position_id" INTEGER NOT NULL,
    "dob" DATE,
    "gender" "Gender" NOT NULL,
    "address" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone_number" TEXT NOT NULL,
    "join_date" TIMESTAMP(3),
    "sk_no" TEXT,
    "status" "StaffStatus" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" VARCHAR,
    "updated_at" TIMESTAMP(6),
    "updated_by" VARCHAR,

    CONSTRAINT "staff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "position" (
    "id" SERIAL NOT NULL,
    "position" TEXT NOT NULL,
    "school_id" UUID NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" VARCHAR,
    "updated_at" TIMESTAMP(6),
    "updated_by" VARCHAR,

    CONSTRAINT "position_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "school_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_position_id_fkey" FOREIGN KEY ("position_id") REFERENCES "position"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
