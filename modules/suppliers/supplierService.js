const connection = require("../../database/conniction");
const addSupplier = (name,contact, callback) => {
    const sql = "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?,?,)";
    connection.query(sql, [name, contact], callback);
};
module.exports = {addSupplier};