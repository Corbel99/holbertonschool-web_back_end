-- Lists all bands with Glam rock as their main style
-- ranked by their longevity (lifespan in years) up to 2024

-- Lifespan = split year (or 2024 if still active) minus formed year
SELECT band_name, IFNULL(split, 2024) - formed AS lifespan FROM metal_bands
WHERE style LIKE '%Glam rock%'
ORDER BY lifespan DESC;
