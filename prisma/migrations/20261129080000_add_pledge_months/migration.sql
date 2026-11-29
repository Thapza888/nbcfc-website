-- The pledge term: 3, 6 or 12 months. Nullable on purpose.
--
-- Pledges taken before this column existed had a hand-typed total and no term,
-- so there is nothing truthful to backfill. A null reads as "not recorded" in
-- the admin ledger rather than being guessed as 12.
ALTER TABLE "pledges" ADD COLUMN "months" INTEGER;
