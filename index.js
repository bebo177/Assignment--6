const express = require ("express");
const bodyParser = require("body-parser");

const productsController = require("./modules/products/productController");
const suppliersController = require("./modules/suppliers/suppliersController");
const salesController= require("./modules/sales/salesController");

const app = express();
app.use(bodyParser.json());

app.post("/products",productsController.createProduct);
app.put("/products/price", productsController.updatePrice);
app.delete("/products", productsController.deleteProduct);

app.post("/suppliers", suppliersController.createSupplier);
app.post("/sales", salesController.createSale);

const PORT = 3000;
app.listen(PORT, () => console.log(`server running on port ${PORT}`));
