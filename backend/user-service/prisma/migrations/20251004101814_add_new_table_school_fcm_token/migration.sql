-- CreateTable
CREATE TABLE "users"."SchoolFcmToken" (
    "id" TEXT NOT NULL,
    "school_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SchoolFcmToken_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SchoolFcmToken_token_key" ON "users"."SchoolFcmToken"("token");

-- CreateIndex
CREATE INDEX "SchoolFcmToken_school_id_idx" ON "users"."SchoolFcmToken"("school_id");
