import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, ChevronRight, LayoutGrid, Sparkles } from "lucide-react";
import { categories } from "../assets/assets";

const Products = () => {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    let result = products;

    // Filter by Category
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by Search Query
    if (searchQuery.length > 0) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory]);

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="mb-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-3"
        >
          <Sparkles size={16} />
          <span>Our Collection</span>
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
          Explore <span className="text-primary text-gradient">Products</span>
        </h1>
        <p className="text-slate-500 mt-2 max-w-2xl">
          Discover our wide range of fresh groceries, organic vegetables, and daily essentials delivered straight to your door.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="sticky top-28 space-y-8">
            <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="flex items-center gap-2 mb-6 px-2">
                <Filter size={18} className="text-primary" />
                <h3 className="font-black text-slate-800 uppercase tracking-widest text-xs">Categories</h3>
              </div>
              
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory("All")}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                    selectedCategory === "All" 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <LayoutGrid size={18} />
                    <span className="font-bold text-sm">All Products</span>
                  </div>
                  <ChevronRight size={14} className={`transition-transform ${selectedCategory === "All" ? "translate-x-1" : "group-hover:translate-x-1"}`} />
                </button>

                {categories.map((cat) => (
                  <button
                    key={cat.path}
                    onClick={() => setSelectedCategory(cat.path)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                      selectedCategory === cat.path 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                    }`}
                  >
                    <div className="flex items-center gap-3 text-sm">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${selectedCategory === cat.path ? "bg-white/20" : "bg-slate-100 group-hover:bg-primary/10"}`}>
                        <img src={cat.image} alt={cat.text} className="w-5 h-5 object-contain" />
                      </div>
                      <span className="font-bold">{cat.text}</span>
                    </div>
                    <ChevronRight size={14} className={`transition-transform ${selectedCategory === cat.path ? "translate-x-1" : "group-hover:translate-x-1"}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Promo Card in Sidebar */}
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <p className="text-primary font-black text-[10px] uppercase tracking-[0.2em] mb-2">Special Offer</p>
              <h4 className="text-xl font-black mb-4">Get 20% Off on First Order</h4>
              <button className="text-xs font-bold bg-white text-slate-900 px-6 py-2.5 rounded-full hover:bg-primary hover:text-white transition-colors">
                Claim Now
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div 
                key={selectedCategory + searchQuery}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {filteredProducts
                  .filter((product) => product.inStock)
                  .map((product, index) => (
                    <ProductCard key={product._id || index} product={product} />
                  ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-[3rem] border border-slate-100 shadow-sm px-6"
              >
                <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-300">
                  <LayoutGrid size={48} />
                </div>
                <h3 className="text-2xl font-black text-slate-800">No products found</h3>
                <p className="text-slate-500 mt-2 max-w-sm">
                  We couldn't find any items matching your criteria. Try adjusting your filters or search query.
                </p>
                <button 
                  onClick={() => { setSelectedCategory("All"); }}
                  className="mt-8 px-8 py-3 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20"
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Products;
