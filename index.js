const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const productRoutes = require('./routes/product.route.js');
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use('/api/products', productRoutes);
app.get('/', (req, res) => {
    res.send('Hello from Node API Server!');
});

mongoose.connect("mongodb+srv://msamvvik34_db_user:ME5KUQpQxWwmNtXv@cluster0.qc0q6fh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",{})
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    })    
    .catch(() => {
        console.log('Failed to connect to MongoDB');
    });  