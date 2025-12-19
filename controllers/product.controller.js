const Product = require("../model/product");


// Get all products
const getProducts = async (req, res) => {
    try{
        const products = await Product.find()
        res.status(200).send(products);
    }catch(err){
        res.status(500).send(err);
    }
}


// Get a single product by ID
const getProduct = async (req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findById(id);
        if(!product){
            return res.status(404).send();
        }
        res.status(200).send(product);
    }catch(err){
        res.status(500).send(err);
    }
}

// Create a new product
const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body); // create + save

        res.status(201).send(product);
    }
    catch (err) {
        res.status(400).send(err);
    }
}

// Update a product by ID
const updateProduct = async (req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id,req.body)
        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    }
    catch(err){
        res.status(500).send(err);
    }
}

// Delete a product by ID
const deleteProduct = async (req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);
        if(!product){
            return res.status(404).send();
        }
        res.status(200).send({message: 'Product deleted successfully' });
    }catch(err){
        res.status(500).send(err);
    }
}

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
}