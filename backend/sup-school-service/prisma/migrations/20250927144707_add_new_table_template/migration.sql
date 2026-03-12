-- CreateTable
CREATE TABLE "school"."template" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "template" TEXT NOT NULL,

    CONSTRAINT "template_pkey" PRIMARY KEY ("id")
);
