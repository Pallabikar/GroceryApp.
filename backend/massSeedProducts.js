import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config();

const categories = [
  { name: "Vegetables", images: ["potato_image_1.png", "potato_image_2.png", "potato_image_3.png", "potato_image_4.png", "tomato_image.png", "tomato_image_2.png", "carrot_image.png", "spinach_image_1.png", "onion_image_1.png", "organic_vegitable_image.png"], bases: ["Potato", "Tomato", "Carrot", "Spinach", "Onion", "Broccoli", "Cauliflower", "Bell Pepper", "Cucumber", "Zucchini", "Garlic", "Ginger", "Cabbage", "Lettuce", "Mushroom"] },
  { name: "Fruits", images: ["apple_image.png", "banana_image_1.png", "mango_image_1.png", "orange_image.png", "grapes_image_1.png", "fresh_fruits_image.png"], bases: ["Apple", "Banana", "Mango", "Orange", "Grapes", "Pineapple", "Strawberry", "Blueberry", "Watermelon", "Papaya", "Kiwi", "Peach", "Plum", "Pear", "Cherry"] },
  { name: "Drinks", images: ["coca_cola_image.png", "pepsi_image.png", "pepsi_image_2.png", "sprite_image_1.png", "fanta_image_1.png", "seven_up_image_1.png", "bottles_image.png"], bases: ["Cola", "Lemon Soda", "Orange Soda", "Energy Drink", "Sparkling Water", "Tonic Water", "Ginger Ale", "Apple Juice", "Mango Juice", "Iced Tea", "Cold Brew", "Fruit Punch", "Lemonade", "Grape Juice", "Coconut Water"] },
  { name: "Instant", images: ["maggi_image.png", "top_ramen_image.png", "knorr_soup_image.png", "yippee_image.png", "maggi_oats_image.png"], bases: ["Instant Noodles", "Masala Oats", "Tomato Soup", "Chicken Soup", "Cup Noodles", "Pasta", "Mac & Cheese", "Poha", "Upma", "Sweet Corn", "Popcorn", "Mushroom Soup", "Veg Noodles", "Hakka Noodles", "Ramen"] },
  { name: "Dairy", images: ["amul_milk_image.png", "paneer_image.png", "cheese_image.png", "eggs_image.png", "paneer_image_2.png", "dairy_product_image.png", "yogurt_image_1.png"], bases: ["Milk", "Paneer", "Cheese", "Eggs", "Butter", "Yogurt", "Cream", "Buttermilk", "Ghee", "Curd", "Flavored Milk", "Tofu", "Margarine", "Mozzarella", "Cheddar"] },
  { name: "Bakery", images: ["brown_bread_image.png", "butter_croissant_image.png", "chocolate_cake_image.png", "whole_wheat_bread_image.png", "vanilla_muffins_image.png", "bakery_image.png"], bases: ["Brown Bread", "Croissant", "Chocolate Cake", "Whole Wheat Bread", "Muffins", "Baguette", "Sourdough", "Donut", "Cupcake", "Cookies", "Fruit Cake", "Pastry", "Pita Bread", "Burger Buns", "Pizza Base"] },
  { name: "Grains", images: ["basmati_rice_image.png", "wheat_flour_image.png", "quinoa_image.png", "brown_rice_image.png", "barley_image.png", "grain_image.png"], bases: ["Basmati Rice", "Wheat Flour", "Quinoa", "Brown Rice", "Barley", "Oats", "Millet", "Lentils", "Chickpeas", "Kidney Beans", "Sona Masoori", "Jasmine Rice", "Corn Flour", "Gram Flour", "Sorghum"] }
];

const modifiers = [
  "Premium", "Organic", "Fresh", "Farm-Picked", "Artisanal", "Classic", "Gourmet", "Export Quality", "Local", "Natural",
  "Handpicked", "Special", "Daily", "Pure", "Finest", "Extra Rich", "Authentic", "Supreme", "Choice", "Select"
];

function generateProducts() {
  const allProducts = [];

  categories.forEach(cat => {
    let count = 0;
    const generatedNames = new Set();

    while (count < 40) {
      const modifier = modifiers[Math.floor(Math.random() * modifiers.length)];
      const base = cat.bases[Math.floor(Math.random() * cat.bases.length)];
      const name = `${modifier} ${base}`;

      if (!generatedNames.has(name)) {
        generatedNames.add(name);

        const price = Math.floor(Math.random() * 500) + 50; // 50 to 550
        const offerPrice = Math.floor(price * (Math.random() * 0.3 + 0.6)); // 60% to 90% of price
        
        const image = cat.images[Math.floor(Math.random() * cat.images.length)];

        allProducts.push({
          name,
          description: [
            `High quality ${base.toLowerCase()} for your everyday needs.`,
            `100% Guaranteed Satisfaction.`,
            `Sourced from the best suppliers.`
          ],
          price,
          offerPrice,
          category: cat.name,
          inStock: true,
          image: [image]
        });

        count++;
      }
    }
  });

  return allProducts;
}

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear all existing products first
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    const newProducts = generateProducts();
    const inserted = await Product.insertMany(newProducts);
    console.log(`\n🎉 Successfully seeded ${inserted.length} products across all 7 categories (40 each)!\n`);

    const summary = {};
    newProducts.forEach(p => {
      summary[p.category] = (summary[p.category] || 0) + 1;
    });
    Object.entries(summary).forEach(([cat, count]) => {
      console.log(`   ✔ ${cat}: ${count} products`);
    });

    mongoose.connection.close();
    console.log('\n🔒 Connection closed. Massive Seeding complete!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
