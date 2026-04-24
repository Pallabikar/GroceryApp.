import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/product.model.js';

dotenv.config();

// Categories must EXACTLY match frontend path values from assets.js:
// Vegetables, Fruits, Drinks, Instant, Dairy, Bakery, Grains

const allProducts = [

  // ─── FRUITS ───────────────────────────────────────────────
  {
    name: "Organic Gala Apples",
    description: ["Fresh, crunchy, and sweet Gala apples.", "Source: Local Organic Farm.", "Pack of 6 apples."],
    price: 120, offerPrice: 99, category: "Fruits", inStock: true,
    image: ["apple_image.png"]
  },
  {
    name: "Ripe Bananas",
    description: ["Natural energy booster.", "Premium quality bananas.", "Bunch of 6."],
    price: 60, offerPrice: 48, category: "Fruits", inStock: true,
    image: ["banana_image_1.png"]
  },
  {
    name: "Fresh Mangoes",
    description: ["Alphonso variety, king of mangoes.", "Rich, creamy texture and sweet taste.", "Pack of 4."],
    price: 250, offerPrice: 199, category: "Fruits", inStock: true,
    image: ["mango_image_1.png"]
  },
  {
    name: "Navel Oranges",
    description: ["Juicy and vitamin C rich.", "Perfect for juicing or eating fresh.", "Pack of 6."],
    price: 90, offerPrice: 74, category: "Fruits", inStock: true,
    image: ["orange_image.png"]
  },
  {
    name: "Black Seedless Grapes",
    description: ["Sweet, plump, and seedless.", "Great for snacking or salads.", "500g punnet."],
    price: 150, offerPrice: 129, category: "Fruits", inStock: true,
    image: ["grapes_image_1.png"]
  },

  // ─── VEGETABLES ───────────────────────────────────────────
  {
    name: "Baby Potatoes",
    description: ["Small, tender baby potatoes.", "Perfect for roasting or curries.", "500g bag."],
    price: 55, offerPrice: 44, category: "Vegetables", inStock: true,
    image: ["potato_image_1.png"]
  },
  {
    name: "Fresh Tomatoes",
    description: ["Vine-ripened, juicy tomatoes.", "No pesticides used.", "500g pack."],
    price: 40, offerPrice: 32, category: "Vegetables", inStock: true,
    image: ["tomato_image.png"]
  },
  {
    name: "Organic Carrots",
    description: ["Crunchy, sweet, and organic.", "Rich in beta-carotene.", "500g bundle."],
    price: 50, offerPrice: 40, category: "Vegetables", inStock: true,
    image: ["carrot_image.png"]
  },
  {
    name: "Fresh Spinach Bundle",
    description: ["Rich in iron and vitamins.", "Washed and ready to cook.", "250g bundle."],
    price: 45, offerPrice: 35, category: "Vegetables", inStock: true,
    image: ["spinach_image_1.png"]
  },
  {
    name: "Red Onions",
    description: ["Sharp flavor, ideal for cooking and salads.", "Grown locally.", "1kg bag."],
    price: 60, offerPrice: 49, category: "Vegetables", inStock: true,
    image: ["onion_image_1.png"]
  },

  // ─── DRINKS ───────────────────────────────────────────────
  {
    name: "Coca-Cola Classic",
    description: ["Original taste, ice cold refreshment.", "The world's favourite soft drink.", "330ml Can."],
    price: 45, offerPrice: 39, category: "Drinks", inStock: true,
    image: ["coca_cola_image.png"]
  },
  {
    name: "Pepsi Original",
    description: ["Bold and refreshing cola flavour.", "Zero artificial colours.", "330ml Can."],
    price: 45, offerPrice: 39, category: "Drinks", inStock: true,
    image: ["pepsi_image.png"]
  },
  {
    name: "Sprite Lemon-Lime",
    description: ["Crisp lemon-lime taste.", "No caffeine, no artificial flavours.", "330ml Can."],
    price: 45, offerPrice: 38, category: "Drinks", inStock: true,
    image: ["sprite_image_1.png"]
  },
  {
    name: "Fanta Orange",
    description: ["Bursting with orange flavour.", "Refreshing and fizzy.", "330ml Can."],
    price: 45, offerPrice: 38, category: "Drinks", inStock: true,
    image: ["fanta_image_1.png"]
  },
  {
    name: "7UP Lemon Fresh",
    description: ["Clear, crisp and refreshing.", "Natural lemon and lime flavors.", "330ml Can."],
    price: 45, offerPrice: 38, category: "Drinks", inStock: true,
    image: ["seven_up_image_1.png"]
  },

  // ─── DAIRY ────────────────────────────────────────────────
  {
    name: "Farm Fresh Full Cream Milk",
    description: ["Pure cow milk, pasteurized.", "No preservatives added.", "1 Litre pack."],
    price: 85, offerPrice: 79, category: "Dairy", inStock: true,
    image: ["amul_milk_image.png"]
  },
  {
    name: "Fresh Paneer Block",
    description: ["Soft and creamy cottage cheese.", "Made from full cream milk.", "200g block."],
    price: 120, offerPrice: 99, category: "Dairy", inStock: true,
    image: ["paneer_image.png"]
  },
  {
    name: "Cheddar Cheese Slice",
    description: ["Mature, sharp cheddar flavour.", "Ready-to-use sliced cheese.", "200g pack, 10 slices."],
    price: 200, offerPrice: 169, category: "Dairy", inStock: true,
    image: ["cheese_image.png"]
  },
  {
    name: "Free Range Eggs",
    description: ["Farm fresh, free-range eggs.", "Naturally nutritious and rich in protein.", "Box of 12."],
    price: 95, offerPrice: 84, category: "Dairy", inStock: true,
    image: ["eggs_image.png"]
  },
  {
    name: "Fresh Paneer Cubes",
    description: ["Pre-cut paneer cubes ready to cook.", "Great for curries and stir-fries.", "250g pack."],
    price: 140, offerPrice: 119, category: "Dairy", inStock: true,
    image: ["paneer_image_2.png"]
  },

  // ─── BAKERY ───────────────────────────────────────────────
  {
    name: "Whole Wheat Brown Bread",
    description: ["Freshly baked whole wheat bread.", "No added sugar or preservatives.", "400g loaf."],
    price: 55, offerPrice: 49, category: "Bakery", inStock: true,
    image: ["brown_bread_image.png"]
  },
  {
    name: "Butter Croissant",
    description: ["Flaky, buttery French-style croissant.", "Baked fresh every morning.", "Pack of 4."],
    price: 120, offerPrice: 99, category: "Bakery", inStock: true,
    image: ["butter_croissant_image.png"]
  },
  {
    name: "Chocolate Celebration Cake",
    description: ["Rich, moist chocolate sponge cake.", "Frosted with dark chocolate ganache.", "500g cake."],
    price: 450, offerPrice: 399, category: "Bakery", inStock: true,
    image: ["chocolate_cake_image.png"]
  },
  {
    name: "Whole Wheat Artisan Bread",
    description: ["Stone-baked, artisanal whole wheat loaf.", "High fibre and nutritious.", "600g loaf."],
    price: 75, offerPrice: 64, category: "Bakery", inStock: true,
    image: ["whole_wheat_bread_image.png"]
  },
  {
    name: "Vanilla Muffins",
    description: ["Soft, fluffy vanilla muffins with sugar topping.", "Baked fresh daily.", "Pack of 6."],
    price: 180, offerPrice: 149, category: "Bakery", inStock: true,
    image: ["vanilla_muffins_image.png"]
  },

  // ─── INSTANT ──────────────────────────────────────────────
  {
    name: "Maggi 2-Minute Noodles",
    description: ["The original quick-cook noodle.", "Ready in just 2 minutes.", "Pack of 4 x 70g."],
    price: 72, offerPrice: 60, category: "Instant", inStock: true,
    image: ["maggi_image.png"]
  },
  {
    name: "Top Ramen Masala",
    description: ["Spicy masala flavour instant noodles.", "Rich broth and firm noodles.", "Pack of 4 x 70g."],
    price: 68, offerPrice: 55, category: "Instant", inStock: true,
    image: ["top_ramen_image.png"]
  },
  {
    name: "Knorr Tomato Soup",
    description: ["Classic tomato soup from Knorr.", "Just add water and heat.", "Pack of 3 sachets."],
    price: 90, offerPrice: 75, category: "Instant", inStock: true,
    image: ["knorr_soup_image.png"]
  },
  {
    name: "Sunfeast Yippee Noodles",
    description: ["Smooth, non-sticky noodles in a tangy masala.", "Loved by kids and adults.", "Pack of 4 x 65g."],
    price: 68, offerPrice: 56, category: "Instant", inStock: true,
    image: ["yippee_image.png"]
  },
  {
    name: "Maggi Oats Noodles",
    description: ["Healthy oats-based instant noodles.", "High fibre, low fat.", "Pack of 4 x 58g."],
    price: 110, offerPrice: 89, category: "Instant", inStock: true,
    image: ["maggi_oats_image.png"]
  },

  // ─── GRAINS ───────────────────────────────────────────────
  {
    name: "Basmati Rice Premium",
    description: ["Long-grain, aromatic basmati rice.", "Aged for 2 years for the perfect texture.", "5kg bag."],
    price: 650, offerPrice: 549, category: "Grains", inStock: true,
    image: ["basmati_rice_image.png"]
  },
  {
    name: "Whole Wheat Flour (Atta)",
    description: ["Stone-ground whole wheat flour.", "High fibre, perfect for rotis.", "5kg bag."],
    price: 280, offerPrice: 239, category: "Grains", inStock: true,
    image: ["wheat_flour_image.png"]
  },
  {
    name: "Organic Quinoa",
    description: ["Complete protein source with all 9 amino acids.", "Certified organic.", "500g bag."],
    price: 350, offerPrice: 299, category: "Grains", inStock: true,
    image: ["quinoa_image.png"]
  },
  {
    name: "Brown Rice",
    description: ["Whole grain brown rice, rich in fibre.", "Perfect for healthy meals.", "2kg bag."],
    price: 220, offerPrice: 189, category: "Grains", inStock: true,
    image: ["brown_rice_image.png"]
  },
  {
    name: "Pearl Barley",
    description: ["Versatile grain for soups, stews, and salads.", "Rich in dietary fibre.", "500g bag."],
    price: 150, offerPrice: 129, category: "Grains", inStock: true,
    image: ["barley_image.png"]
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear all existing products first
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    const inserted = await Product.insertMany(allProducts);
    console.log(`\n🎉 Successfully seeded ${inserted.length} products across all 7 categories:\n`);

    const summary = {};
    allProducts.forEach(p => {
      summary[p.category] = (summary[p.category] || 0) + 1;
    });
    Object.entries(summary).forEach(([cat, count]) => {
      console.log(`   ✔ ${cat}: ${count} products`);
    });

    mongoose.connection.close();
    console.log('\n🔒 Connection closed. Seeding complete!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
