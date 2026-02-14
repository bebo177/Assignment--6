const productService = require('./productService');

const createProduct = (req,res) => {
    const { name , price, stock , supplierId } = req.body;
    productService.addProduct(name,price,stock,supplierId,(err, result) =>{
        if(err) res.status(500).send(err);
        else res.send("product added.");
    });
};

const updatePrice = (req,res) => {
    const { name , price } = req.body;
    productService.updateProductPrice(name, price,(err)=>{
        if(err) res.status(500).send(err);
        else res.send("Product price updated");
    });
};

const deleteProduct = (req , res) => {
    const {name} = req.body;
    productService.deleteProduct(name,(err)=>{
        if(err) res.status(500).send(err);
        else res.send("product deleted");
    });
};
module.exports = {createProduct, updatePrice , deleteProduct};
