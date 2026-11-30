-- Creates a table users (id, email, name, country)
-- country is an enumeration (US, CO, TN), never null, default US
-- The script does not fail if the table already exists

-- Create the users table only if it does not exist yet
CREATE TABLE IF NOT EXISTS users (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255),
    country ENUM('US', 'CO', 'TN') NOT NULL DEFAULT 'US'
);
