-- First Visit Survey: store what the four-question sheet collects, so the
-- church can read responses without digging through an inbox.

CREATE TABLE "experience_survey" (
    "id" TEXT NOT NULL,
    "improve" TEXT,
    "enjoy" TEXT,
    "comeback" TEXT,
    "extra" TEXT,
    "pageUrl" TEXT,
    "sourceIp" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "experience_survey_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "experience_survey_createdAt_idx" ON "experience_survey"("createdAt");
