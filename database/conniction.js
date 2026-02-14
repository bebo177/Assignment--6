const mysql = require("mysql12"); 
const connection = mysql.createConnection({
    host: "location" ,
    user: "root",
    password:"1234",
    database: "RetailDB"
});
connection.connect((err) => {
    if (err) console.error("DB Connection Error", err);
    else console.log("connected to mysql database");
});
module.exports = connection;