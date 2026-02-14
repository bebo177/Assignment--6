CREATE TABLE IF NOT EXISTS Products (
    Products INT AUTO_INCREMENT PRIMARY KEY,
    ProductName TEXT NOT NULL,
    Price DECIMAL (10,2),
    StockQuantity INT,
    SupplierID INT,
    FOREIGION KEY (SupplierID) REFERENCES Suppliers(SupplierID)
);