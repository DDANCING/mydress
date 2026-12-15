CREATE TABLE "BioWhatsappClickDaily" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BioWhatsappClickDaily_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "BioWhatsappClickDaily_date_key" ON "BioWhatsappClickDaily"("date");
