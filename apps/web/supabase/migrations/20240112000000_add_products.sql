-- ─────────────────────────────────────────────────────────────────────────────
-- ReachBase — Products (onboarding questionnaire)
-- ─────────────────────────────────────────────────────────────────────────────

-- ─── Category enum ────────────────────────────────────────────────────────────

CREATE TYPE product_category AS ENUM (
  'saas',
  'e_commerce',
  'fintech',
  'healthtech',
  'edtech',
  'devtools',
  'martech',
  'specific_skill',
  'other'
);

-- ─── Stage enum ───────────────────────────────────────────────────────────────

CREATE TYPE product_stage AS ENUM (
  'idea',
  'mvp_beta',
  'launched_no_revenue',
  'launched_under_1k',
  'growing_1k_10k',
  'scaling_10k_plus'
);

-- ─── Products table ───────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS products (
  id                  UUID            PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id        UUID            NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  product_name        TEXT            NOT NULL CHECK (char_length(product_name) BETWEEN 2 AND 100),
  product_url         TEXT,
  description         TEXT            NOT NULL CHECK (char_length(description) BETWEEN 50 AND 1000),
  category            product_category NOT NULL,
  sub_category        TEXT,           -- free-text when category = 'other' or 'specific_skill'
  target_customer     TEXT            CHECK (target_customer IS NULL OR char_length(target_customer) BETWEEN 20 AND 500),
  stage               product_stage   NOT NULL,
  value_propositions  TEXT[]          DEFAULT '{}',  -- up to 5 items, each 10–200 chars
  created_at          TIMESTAMPTZ     NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ     NOT NULL DEFAULT now()
);

-- ─── Indexes ──────────────────────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_products_workspace ON products (workspace_id);
CREATE INDEX IF NOT EXISTS idx_products_category  ON products (category);

-- ─── Updated-at trigger ───────────────────────────────────────────────────────

CREATE OR REPLACE FUNCTION update_products_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_products_updated_at();
