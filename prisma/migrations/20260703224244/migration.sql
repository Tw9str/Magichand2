-- CreateEnum
CREATE TYPE "ReviewStatus" AS ENUM ('PENDING', 'PUBLISHED', 'REJECTED');

-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "businessName" TEXT NOT NULL DEFAULT 'Magic Hand',
    "tagline" TEXT NOT NULL DEFAULT 'Cleaning services',
    "phone" TEXT NOT NULL DEFAULT '+15550147622',
    "phoneDisplay" TEXT NOT NULL DEFAULT '+1 (555) 014-7622',
    "whatsappNumber" TEXT NOT NULL DEFAULT '15550147622',
    "whatsappText" TEXT NOT NULL DEFAULT 'Hello Magic Hand, I would like a cleaning quote.',
    "email" TEXT NOT NULL DEFAULT 'hello@magichand.cleaning',
    "hours" TEXT NOT NULL DEFAULT 'Mon-Sat, 7:00 AM-7:00 PM',
    "serviceArea" TEXT NOT NULL DEFAULT 'Residential and commercial routes',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContentEntry" (
    "key" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'text',
    "label" TEXT NOT NULL,
    "section" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ContentEntry_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "Review" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT '',
    "rating" INTEGER NOT NULL,
    "quote" TEXT NOT NULL,
    "status" "ReviewStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReviewInvite" (
    "token" TEXT NOT NULL,
    "customer" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "usedAt" TIMESTAMP(3),
    "reviewId" TEXT,

    CONSTRAINT "ReviewInvite_pkey" PRIMARY KEY ("token")
);

-- CreateIndex
CREATE UNIQUE INDEX "ReviewInvite_reviewId_key" ON "ReviewInvite"("reviewId");

-- AddForeignKey
ALTER TABLE "ReviewInvite" ADD CONSTRAINT "ReviewInvite_reviewId_fkey" FOREIGN KEY ("reviewId") REFERENCES "Review"("id") ON DELETE SET NULL ON UPDATE CASCADE;
