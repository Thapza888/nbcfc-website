-- Additive migration: allocate a pledge to one campaign project.
--
-- Safe to run against a database that already holds pledges. The column is
-- nullable with no default, so every existing row keeps its data and reads as
-- "no project named" — which is the truth about it. Nothing is backfilled,
-- because guessing which project a past pledge belonged to would make the
-- per-project figures fiction.
--
-- Run with:
--   npx prisma migrate deploy
-- or, against a single database by hand:
--   psql "$DATABASE_URL" -f prisma/migrations/20261126120000_add_pledge_project/migration.sql

-- AlterTable
ALTER TABLE "pledges" ADD COLUMN IF NOT EXISTS "project" TEXT;

-- CreateIndex
CREATE INDEX IF NOT EXISTS "pledges_project_deletedAt_idx"
  ON "pledges"("project", "deletedAt");
