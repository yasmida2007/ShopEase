require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
    {
        name: "Classic Watch",
        price: 1499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Elegant classic wrist watch."
    },
    {
        name: "Sports Shoes",
        price: 2499,
        category: "Footwear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        description: "Comfortable sports running shoes."
    },
    {
        name: "Stylish Handbag",
        price: 1999,
        category: "Bags",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500",
        description: "Stylish handbag for everyday use."
    },
    {
        name: "Wireless Headphones",
        price: 2999,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        description: "Wireless headphones with clear sound."
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Connected!");

await Promise.all(
    products.map(product =>
        Product.updateOne(
            { name: product.name },
            {
                $set: {
                    image: product.image,
                    description: product.description
                }
            }
        )
    )
);

console.log("Product images and descriptions updated successfully!");

console.log("Product images updated successfully!");

        console.log("Four products inserted successfully!");

    } catch (error) {
        console.error("Seed error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();