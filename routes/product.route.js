const express = require("express")
const app = express();
const Product = require("../model/product");
const router = express.Router();
const {getProducts,getProduct,createProduct,updateProduct,deleteProduct} = require("../controllers/product.controller")

//get all products
router.get("/",getProducts)

//get single product by id
router.get("/:id",getProduct)

//create a new product
router.post("/",createProduct)

//update a product by id
router.put("/:id",updateProduct)

//delete a product by id
router.delete("/:id",deleteProduct)

module.exports = router;