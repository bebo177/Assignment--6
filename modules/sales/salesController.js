const salesServices = require ("./salesServices");
const createSale = (req, res) => {
    const {productId, quantity, date} = req.body;
    salesServices.addSale(productId, quantity, date,(err)=>{
        if(err) res.status(500).send(err);
        else res.send("sales added");
    });
};
module.exports = { createSale};
