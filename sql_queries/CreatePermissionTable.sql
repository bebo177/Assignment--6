CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'password123';
GRANT SELECT, INSERT ON RetailDB.* TO 'store_manager'@'localhost';
GRANT DELETE ON Sales TO 'store_manager'@'localhost';