-- Creates a trigger that resets valid_email
-- only when the email has been changed

-- Before each update on users, reset valid_email if the email is different
DELIMITER $$
CREATE TRIGGER reset_valid_email
BEFORE UPDATE ON users
FOR EACH ROW
BEGIN
    IF NEW.email <> OLD.email THEN
        SET NEW.valid_email = 0;
    END IF;
END$$
DELIMITER ;
