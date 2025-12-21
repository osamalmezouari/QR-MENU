-- Add new dual status columns for subscriptions
-- Migration: Separate billing logic from access logic

-- Step 1: Add new columns
ALTER TABLE subscriptions 
  ADD COLUMN IF NOT EXISTS billing_status VARCHAR(50) DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS next_billing_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS access_ends_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMPTZ;

-- Step 2: Migrate data from old columns to new
UPDATE subscriptions SET 
  billing_status = COALESCE(status, 'active'),
  next_billing_at = renews_at,
  access_ends_at = ends_at
WHERE billing_status IS NULL OR next_billing_at IS NULL;

-- Step 3: Make update_payment_url optional (nullable)
ALTER TABLE subscriptions 
  ALTER COLUMN update_payment_url DROP NOT NULL;

-- Step 4: Drop old columns (after verifying data migration)
ALTER TABLE subscriptions 
  DROP COLUMN IF EXISTS status,
  DROP COLUMN IF EXISTS renews_at,
  DROP COLUMN IF EXISTS ends_at;

-- Step 5: Clean up legacy columns if they exist
ALTER TABLE subscriptions 
  DROP COLUMN IF EXISTS lemon_squeezy_id,
  DROP COLUMN IF EXISTS paddle_subscription_id,
  DROP COLUMN IF EXISTS paddle_customer_id;
