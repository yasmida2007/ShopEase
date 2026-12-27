const mongoose = require("mongoose");

// Create product schema
const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    image: {
        type: String
    },
    description:{
        type:String,
       required:true
    }

});

// Create Product model
const Product = mongoose.model(
    "Product",
    productSchema
);

module.exports = Product;