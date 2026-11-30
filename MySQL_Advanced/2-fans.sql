-- Ranks country origins of bands by their number of (non-unique) fans
-- Result columns: origin and nb_fans

-- Sum the fans of each origin and order from highest to lowest
SELECT origin, SUM(fans) AS nb_fans FROM metal_bands
GROUP BY origin
ORDER BY nb_fans DESC;
