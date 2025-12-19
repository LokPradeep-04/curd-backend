const express = require('express');
const app = express();
app.use(express.json());
const Product = require('./model/product');
const productRouter = require('./routes/product.route');

app.use("/api/products", productRouter);
const mongoose = require('mongoose');
mongoose.connect("mongodb+srv://kurubapradeep44_db_user:Ku8GtpAhzzR04U10@backenddb.cydtzun.mongodb.net/?appName=BackendDb")
    .then(() => {
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });



app.get('/', (req, res) => {
    res.send('Hello, World! ');
});
