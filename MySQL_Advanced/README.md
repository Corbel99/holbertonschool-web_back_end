# MySQL advanced

Holberton School project on advanced MySQL features: constraints, indexes,
stored procedures and functions, views and triggers.

## Learning objectives

- How to create tables with constraints
- How to optimize queries by adding indexes
- What stored procedures and functions are, and how to implement them in MySQL
- What views are, and how to implement them in MySQL
- What triggers are, and how to implement them in MySQL

## Requirements

- All files are executed on Ubuntu 20.04 LTS using MySQL 8.0
- All files end with a new line
- Each SQL query has a comment just before it
- Each file starts with a comment describing the task
- All SQL keywords are in uppercase (`SELECT`, `WHERE`…)

## Usage

```bash
cat 0-uniq_users.sql | mysql -uroot -p holberton
```

## Tasks

| # | Task | File | Description |
|---|------|------|-------------|
| 0 | We are all unique! | `0-uniq_users.sql` | Creates a `users` table with a unique, non-null `email` |
| 1 | In and not out | `1-country_users.sql` | Creates a `users` table with a `country` enumeration (US, CO, TN) |
| 2 | Best band ever! | `2-fans.sql` | Ranks band origins by total number of fans |
| 3 | Old school band | `3-glam_rock.sql` | Lists Glam rock bands ranked by lifespan up to 2024 |
| 4 | Buy buy buy | `4-store.sql` | Trigger that decreases an item's quantity after a new order |
| 5 | Email validation to sent | `5-valid_email.sql` | Trigger that resets `valid_email` when the email changes |
| 6 | Add bonus | `6-bonus.sql` | Stored procedure `AddBonus` that adds a correction (creates the project if needed) |
| 7 | Average score | `7-average_score.sql` | Stored procedure that computes and stores a student's average score |
| 8 | Optimize simple search | `8-index_my_names.sql` | Index on the first letter of `name` in `names` |
| 9 | Optimize search and score | `9-index_name_score.sql` | Index on the first letter of `name` and `score` in `names` |
| 10 | Safe divide | `10-div.sql` | Function `SafeDiv` that returns a / b, or 0 if b is 0 |
| 11 | No table for a meeting | `11-need_meeting.sql` | View listing students with score < 80 and no recent meeting |



## Author

Thomas — [Corbel99](https://github.com/Corbel99)
