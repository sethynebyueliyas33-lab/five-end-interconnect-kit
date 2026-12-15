-- Delegation queue schema (SQL): dot/Gemini delegate, executor claims atomically.
CREATE TABLE IF NOT EXISTS delegations (
  id          TEXT PRIMARY KEY,
  source      TEXT NOT NULL,            -- dot | gemini | kk | phone
  backend     TEXT NOT NULL,            -- agy | codex | chatgpt | dot | gemini
  prompt      TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'pending',  -- pending|claimed|done|blocked|failed
  claimed_at  TIMESTAMPTZ,
  lease_until TIMESTAMPTZ,
  result      TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ
);
-- Atomic claim: UPDATE delegations SET status='claimed', claimed_at=now(),
--   lease_until=now()+interval '30 minutes'
-- WHERE id=(SELECT id FROM delegations WHERE status='pending'
--           ORDER BY created_at FOR UPDATE SKIP LOCKED LIMIT 1)
-- RETURNING *;
CREATE INDEX IF NOT EXISTS idx_delegations_status_created
  ON delegations (status, created_at);
