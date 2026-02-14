const connection = require("../../database/conniction");
const addSale = (productId, quantity, date, callback)=>{
    const sql = "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?,?,?)";
    connection.query(sql,[productId, quantity, date], callback);
};
module.exports = {addSale};
