-- Creates an index idx_name_first on the table names
-- Only the first letter of name is indexed

-- Index the first character of name
CREATE INDEX idx_name_first ON names(name(1));
