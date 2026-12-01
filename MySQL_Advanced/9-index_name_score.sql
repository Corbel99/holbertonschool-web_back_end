-- Creates an index idx_name_first_score on the table names
-- Only the first letter of name and score are indexed

-- Index the first character of name, then score
CREATE INDEX idx_name_first_score ON names(name(1), score);
