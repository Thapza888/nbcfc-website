-- Pledges recorded outside this system.
--
-- The campaign page's "pledged" figure was only ever the sum of rows in
-- `pledges`. The office also holds pledges that were never entered on the form
-- (taken in person, on paper, or before the page existed), so the barometer
-- read low and there was no way to record them without inventing donor rows.
--
-- This is a baseline that ADDS to the database sum. It never replaces it, so a
-- pledge entered here and a pledge entered on the form both count.
ALTER TABLE "campaign_settings"
  ADD COLUMN IF NOT EXISTS "pledgedBaselineCents" INTEGER NOT NULL DEFAULT 0;
