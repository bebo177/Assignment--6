const connection = require('../../database/conniction');

const addProduct = (name , price , stock , suppliers , callback) => {
    const sql = "INSERT INTO Products (ProductName , Price, StockQuantity, SupplierID) Values (?,?,?) ";
    connection.query(sql, [name, price , stock , supplierId], callback);
};
const updateProductPrice = (name , price , callback) => {
    const sql = "UPDATE Products Set Price=? WHERE ProductName=?";
    connection.query(sql, [price,name], callback);
};
const deleteProduct = (name, callback) => {
    const sql = "DELETE FROM Products WHERE ProductName=?";
    connection.query(sql , [name], callback);
};
module.exports = {addProduct, updateProductPrice , deleteProduct}; 