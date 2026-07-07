-- Backfill existing content as English, then allow one row per locale/key.
ALTER TABLE "ContentEntry" ADD COLUMN "locale" TEXT NOT NULL DEFAULT 'en';

ALTER TABLE "ContentEntry" DROP CONSTRAINT "ContentEntry_pkey";

ALTER TABLE "ContentEntry" ADD CONSTRAINT "ContentEntry_pkey" PRIMARY KEY ("locale", "key");