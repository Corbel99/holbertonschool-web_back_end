-- Creates a view need_meeting that lists all students
-- with a score under 80 and no meeting or a meeting older than 1 month

-- Students who need a meeting
CREATE VIEW need_meeting AS
SELECT name
FROM students
WHERE score < 80
AND (last_meeting IS NULL OR last_meeting < DATE_SUB(CURDATE(), INTERVAL 1 MONTH));
