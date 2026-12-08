-- Wie oft wurde ein Name gesehen / gemocht?
CREATE TABLE IF NOT EXISTS name_stats (
  name  TEXT PRIMARY KEY,
  seen  INTEGER NOT NULL DEFAULT 0,
  likes INTEGER NOT NULL DEFAULT 0
);

-- Wie oft wurden zwei Namen von derselben Person gemocht? (immer a < b)
CREATE TABLE IF NOT EXISTS name_pairs (
  a TEXT NOT NULL,
  b TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (a, b)
);
CREATE INDEX IF NOT EXISTS idx_pairs_b ON name_pairs(b);
