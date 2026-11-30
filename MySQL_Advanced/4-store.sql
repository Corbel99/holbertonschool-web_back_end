-- Creates a trigger that decreases the quantity of an item
-- after adding a new order

-- After each new order, subtract the ordered number from the item's quantity

CREATE TRIGGER decreases_quantity
AFTER INSERT ON orders
FOR EACH ROW
UPDATE items SET quantity = quantity - NEW.number WHERE name = NEW.item_name;
