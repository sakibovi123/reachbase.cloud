-- ─────────────────────────────────────────────────────────────────────────────
-- ReachBase — Initial Schema
-- Auth: Clerk (user IDs are Clerk user_id strings, e.g. "user_2abc...")
-- ─────────────────────────────────────────────────────────────────────────────

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Workspaces ───────────────────────────────────────────────────────────────
-- One workspace is created per user on signup.
-- Users can invite teammates to share a workspace.

CREATE TABLE IF NOT EXISTS workspaces (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT        NOT NULL,
  owner_clerk_id  TEXT        NOT NULL,
  plan            TEXT        NOT NULL DEFAULT 'free'
                              CHECK (plan IN ('free', 'starter', 'growth', 'scale')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_workspaces_owner ON workspaces (owner_clerk_id);

-- ─── Workspace Members ────────────────────────────────────────────────────────
-- Every workspace has at least one ADMIN (the creator).
-- Members can be invited by email; role can be ADMIN or MEMBER.

CREATE TABLE IF NOT EXISTS workspace_members (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id    UUID        NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_clerk_id   TEXT        NOT NULL,
  email           TEXT,
  role            TEXT        NOT NULL DEFAULT 'MEMBER'
                              CHECK (role IN ('ADMIN', 'MEMBER')),
  invited_by      TEXT,                              -- Clerk user_id of inviter
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, user_clerk_id)
);

CREATE INDEX IF NOT EXISTS idx_workspace_members_workspace ON workspace_members (workspace_id);
CREATE INDEX IF NOT EXISTS idx_workspace_members_user      ON workspace_members (user_clerk_id);
