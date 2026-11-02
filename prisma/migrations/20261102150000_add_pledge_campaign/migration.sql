-- Manual additive migration: only the new pledge feature tables.
-- The production database already contains all pre-existing models
-- (sermons, events, ministries, sbi_interest, heartbeat_waitlist, ...).
-- Running this migration in concert with `prisma migrate deploy` extends the
-- schema without touching anything else.

-- CreateTable
CREATE TABLE "pledges" (
    "id" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "surname" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "normalizedEmail" TEXT NOT NULL,
    "monthlyCents" INTEGER NOT NULL,
    "totalCents" INTEGER NOT NULL,
    "consentAt" TIMESTAMP(3) NOT NULL,
    "ipHash" TEXT,
    "userAgent" TEXT,
    "recaptchaScore" DOUBLE PRECISION,
    "deletedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pledges_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_settings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "goalCents" INTEGER NOT NULL DEFAULT 200000000,
    "receivedCents" INTEGER NOT NULL DEFAULT 0,
    "receivedUpdatedAt" TIMESTAMP(3),
    "receivedUpdatedBy" TEXT,
    "pledgeHeading" TEXT NOT NULL DEFAULT 'Pledge towards the new NBCFC campus',
    "pledgeBody" TEXT NOT NULL DEFAULT 'A pledge is a commitment of intent, not a payment. We promise what we plan to give; finance confirms what we have received.',
    "pledgeHeroImageUrl" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "campaign_settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "pledges_deletedAt_createdAt_idx" ON "pledges"("deletedAt", "createdAt");

-- CreateIndex
CREATE INDEX "pledges_normalizedEmail_createdAt_idx" ON "pledges"("normalizedEmail", "createdAt");
