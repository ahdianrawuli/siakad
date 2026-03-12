-- CreateEnum
CREATE TYPE "master"."UserEntities" AS ENUM ('SISWA', 'ORANG_TUA', 'GURU', 'STAFF');

-- CreateEnum
CREATE TYPE "master"."NotificationType" AS ENUM ('FIREBASE', 'WHATSAPP');

-- CreateEnum
CREATE TYPE "master"."NotificationChannels" AS ENUM ('CURRICULUM', 'MASTER', 'PAYMENT', 'SCHOOL', 'STUDENT', 'USER');

-- CreateEnum
CREATE TYPE "master"."NotificationMethods" AS ENUM ('REGISTRATION', 'PAYMENT', 'CREATE_DATA', 'UPDATE_DATA', 'DELETE_DATA', 'PARENTS');

-- CreateTable
CREATE TABLE "master"."provinces" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "provinces_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "master"."cities" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "province_id" TEXT NOT NULL,

    CONSTRAINT "cities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "master"."districts" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "province_id" TEXT NOT NULL,
    "city_id" TEXT NOT NULL,

    CONSTRAINT "districts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "master"."villages" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "province_id" TEXT NOT NULL,
    "city_id" TEXT NOT NULL,
    "district_id" TEXT NOT NULL,

    CONSTRAINT "villages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "master"."wa_record" (
    "id" SERIAL NOT NULL,
    "type" TEXT NOT NULL,
    "phone_number" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "response" TEXT NOT NULL,

    CONSTRAINT "wa_record_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "master"."notification" (
    "id" SERIAL NOT NULL,
    "notification_id" TEXT NOT NULL,
    "user_id_from" TEXT NOT NULL,
    "user_entity_from" "master"."UserEntities" NOT NULL,
    "user_id_to" TEXT NOT NULL,
    "user_entity_to" "master"."UserEntities" NOT NULL,
    "school_id" TEXT NOT NULL,
    "type" "master"."NotificationType" NOT NULL,
    "channel" "master"."NotificationChannels" NOT NULL,
    "method" "master"."NotificationMethods" NOT NULL,
    "content" JSONB NOT NULL,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "notification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "master"."config_lists" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "config_lists_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "provinces_id_idx" ON "master"."provinces"("id");

-- CreateIndex
CREATE INDEX "provinces_name_idx" ON "master"."provinces"("name");

-- CreateIndex
CREATE INDEX "cities_id_idx" ON "master"."cities"("id");

-- CreateIndex
CREATE INDEX "cities_name_idx" ON "master"."cities"("name");

-- CreateIndex
CREATE INDEX "cities_province_id_idx" ON "master"."cities"("province_id");

-- CreateIndex
CREATE INDEX "districts_id_idx" ON "master"."districts"("id");

-- CreateIndex
CREATE INDEX "districts_name_idx" ON "master"."districts"("name");

-- CreateIndex
CREATE INDEX "districts_province_id_idx" ON "master"."districts"("province_id");

-- CreateIndex
CREATE INDEX "districts_city_id_idx" ON "master"."districts"("city_id");

-- CreateIndex
CREATE INDEX "villages_id_idx" ON "master"."villages"("id");

-- CreateIndex
CREATE INDEX "villages_name_idx" ON "master"."villages"("name");

-- CreateIndex
CREATE INDEX "villages_province_id_idx" ON "master"."villages"("province_id");

-- CreateIndex
CREATE INDEX "villages_city_id_idx" ON "master"."villages"("city_id");

-- CreateIndex
CREATE INDEX "villages_district_id_idx" ON "master"."villages"("district_id");

-- CreateIndex
CREATE UNIQUE INDEX "config_lists_code_key" ON "master"."config_lists"("code");
