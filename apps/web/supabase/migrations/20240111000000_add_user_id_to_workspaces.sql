-- ─────────────────────────────────────────────────────────────────────────────
-- Add user_id to Workspaces Table
-- Links workspaces to users
-- ─────────────────────────────────────────────────────────────────────────────

ALTER TABLE workspaces 
ADD COLUMN user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_workspaces_user ON workspaces (user_id);
