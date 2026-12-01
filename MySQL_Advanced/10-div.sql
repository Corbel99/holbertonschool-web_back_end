-- Creates a function SafeDiv that divides a by b
-- and returns 0 if b is equal to 0

-- SafeDiv(a, b)
DELIMITER $$
CREATE FUNCTION SafeDiv(a INT, b INT)
RETURNS FLOAT
DETERMINISTIC
BEGIN
    IF b <> 0 THEN
        RETURN a / b;
    END IF;
    RETURN 0;
END$$
DELIMITER ;
