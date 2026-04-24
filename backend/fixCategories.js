import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config();

const updateCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Re-map categories to match frontend paths
    // Frontend Paths: Vegetables, Fruits, Drinks, Instant, Dairy, Bakery, Grains
    
    // 1. Fruits & Vegetables -> Vegetables
    const res1 = await Product.updateMany(
      { category: "Fruits & Vegetables" },
      { $set: { category: "Vegetables" } }
    );
    console.log(`Updated ${res1.modifiedCount} products from 'Fruits & Vegetables' to 'Vegetables'`);

    // 2. Dairy & Bakery -> Dairy
    const res2 = await Product.updateMany(
      { category: "Dairy & Bakery" },
      { $set: { category: "Dairy" } }
    );
    console.log(`Updated ${res2.modifiedCount} products from 'Dairy & Bakery' to 'Dairy'`);

    // 3. Beverages -> Drinks
    const res3 = await Product.updateMany(
      { category: "Beverages" },
      { $set: { category: "Drinks" } }
    );
    console.log(`Updated ${res3.modifiedCount} products from 'Beverages' to 'Drinks'`);

    // 4. Snacks & Branded Foods -> Instant
    const res4 = await Product.updateMany(
      { category: "Snacks & Branded Foods" },
      { $set: { category: "Instant" } }
    );
    console.log(`Updated ${res4.modifiedCount} products from 'Snacks & Branded Foods' to 'Instant'`);

    mongoose.connection.close();
    console.log('Update complete and connection closed.');
  } catch (error) {
    console.error('Error updating categories:', error);
    process.exit(1);
  }
};

updateCategories();
