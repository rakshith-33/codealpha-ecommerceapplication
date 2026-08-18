const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const products = [
  {
    name: "Aero Wireless Headphones",
    description:
      "Premium wireless headphones with immersive sound and all-day comfort.",
    category: "Audio",
    price: 129,
    oldPrice: 159,
    rating: 4.8,
    reviews: 124,
    stock: 25,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  },

  {
    name: "Minimal Watch",
    description:
      "A clean and timeless watch designed for everyday wear.",
    category: "Accessories",
    price: 89,
    oldPrice: 119,
    rating: 4.7,
    reviews: 89,
    stock: 18,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
  },

  {
    name: "Urban Backpack",
    description:
      "Durable everyday backpack with a clean minimalist design.",
    category: "Lifestyle",
    price: 74,
    oldPrice: 99,
    rating: 4.9,
    reviews: 156,
    stock: 30,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
  },

  {
    name: "Classic Sneakers",
    description:
      "Comfortable everyday sneakers with a timeless silhouette.",
    category: "Footwear",
    price: 110,
    oldPrice: 145,
    rating: 4.8,
    reviews: 203,
    stock: 22,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("Products added successfully ✅");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Seeding failed ❌");
    console.error(error.message);
  }
};

seedDatabase();