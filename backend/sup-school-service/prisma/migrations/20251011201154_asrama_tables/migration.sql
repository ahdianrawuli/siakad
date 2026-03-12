-- CreateTable
CREATE TABLE "dormitory_units" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "dormitory_units_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dormitories" (
    "id" UUID NOT NULL,
    "name" TEXT,
    "dormitory_unit_id" UUID NOT NULL,
    "dormitory_teacher_id" UUID NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "dormitories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dormitory_rooms" (
    "id" UUID NOT NULL,
    "dormitory_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_by" TEXT,
    "updated_at" TIMESTAMP(6),
    "updated_by" TEXT,

    CONSTRAINT "dormitory_rooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dormitory_room_students" (
    "id" UUID NOT NULL,
    "dormitory_room_id" UUID NOT NULL,
    "student_id" TEXT NOT NULL,
    "student" TEXT NOT NULL,
    "student_class" TEXT NOT NULL,
    "student_name" TEXT NOT NULL,
    "student_nisn" TEXT NOT NULL,
    "student_nis" TEXT NOT NULL,

    CONSTRAINT "dormitory_room_students_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "dormitories" ADD CONSTRAINT "dormitories_dormitory_unit_id_fkey" FOREIGN KEY ("dormitory_unit_id") REFERENCES "dormitory_units"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dormitories" ADD CONSTRAINT "dormitories_dormitory_teacher_id_fkey" FOREIGN KEY ("dormitory_teacher_id") REFERENCES "teacher_user_mast"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dormitory_rooms" ADD CONSTRAINT "dormitory_rooms_dormitory_id_fkey" FOREIGN KEY ("dormitory_id") REFERENCES "dormitories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dormitory_room_students" ADD CONSTRAINT "dormitory_room_students_dormitory_room_id_fkey" FOREIGN KEY ("dormitory_room_id") REFERENCES "dormitory_rooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
