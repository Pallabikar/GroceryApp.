import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config();

const products = [
  // Fruits & Vegetables
  {
    name: "Organic Gala Apples",
    description: ["Fresh, crunchy, and sweet Gala apples.", "Source: Local Organic Farm", "Pack of 6"],
    price: 120,
    offerPrice: 99,
    category: "Fruits & Vegetables",
    image: ["1749541542033download (8).jpg"]
  },
  {
    name: "Fresh Spinach Bundle",
    description: ["Rich in iron and vitamins.", "Washed and ready to cook.", "250g bundle"],
    price: 45,
    offerPrice: 35,
    category: "Fruits & Vegetables",
    image: ["1749178557738veg.png"]
  },
  {
    name: "Ripe Bananas",
    description: ["Natural energy booster.", "Premium quality bananas.", "Bunch of 6"],
    price: 60,
    offerPrice: 48,
    category: "Fruits & Vegetables",
    image: ["1749541579900download (11).jpg"]
  },
  // Dairy & Bakery
  {
    name: "Farm Fresh Milk",
    description: ["Pure cow milk, pasteurized.", "No preservatives.", "1 Liter Tetra Pak"],
    price: 85,
    offerPrice: 79,
    category: "Dairy & Bakery",
    image: ["1749541613813download (7).jpg"]
  },
  {
    name: "Greek Yogurt - Blueberry",
    description: ["Thick and creamy yogurt with real blueberries.", "High protein.", "150g Cup"],
    price: 90,
    offerPrice: 75,
    category: "Dairy & Bakery",
    image: ["1749541644900download (10).jpg"]
  },
  {
    name: "Whole Wheat Bread",
    description: ["Freshly baked whole wheat bread.", "No added sugar.", "400g Pack"],
    price: 55,
    offerPrice: 49,
    category: "Dairy & Bakery",
    image: ["1749541579900download (11).jpg"]
  },
  // Beverages
  {
    name: "Cold Pressed Orange Juice",
    description: ["100% natural orange juice.", "No added water or sugar.", "250ml Bottle"],
    price: 150,
    offerPrice: 129,
    category: "Beverages",
    image: ["1749541542033download (8).jpg"]
  },
  {
    name: "Premium Ground Coffee",
    description: ["Rich aroma and deep flavor.", "Dark Roast.", "200g Tin"],
    price: 450,
    offerPrice: 399,
    category: "Beverages",
    image: ["1749541613813download (7).jpg"]
  },
  // Snacks & Branded Foods
  {
    name: "Roasted Almonds",
    description: ["Salted and roasted premium almonds.", "Great for snacking.", "100g Pack"],
    price: 280,
    offerPrice: 249,
    category: "Snacks & Branded Foods",
    image: ["1749542425522download (13).jpg"]
  },
  {
    name: "Dark Chocolate - 70% Cocoa",
    description: ["Intense dark chocolate.", "Fine artisanal quality.", "80g Bar"],
    price: 180,
    offerPrice: 155,
    category: "Snacks & Branded Foods",
    image: ["1749542425522download (13).jpg"]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Optional: Clear existing products
    // await Product.deleteMany({});
    // console.log('Cleared existing products');

    await Product.insertMany(products);
    console.log(`${products.length} products added successfully!`);

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
