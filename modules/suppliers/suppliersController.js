const supplierService = require("./supplierService");
const createSupplier = (req, res) => {
    const { name , contact } = req.body;
    supplierService.addSupplier(name, contact, (err) =>{
        if(err) res.status(500).send(err);
        else res.send("supplier added");
    });
};
module.exports = { createSupplier};
