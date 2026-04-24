import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, LayoutGrid, Filter, Sparkles, ShoppingBag } from "lucide-react";

const ProductCategory = () => {
  const { products } = useAppContext();
  const { category } = useParams();
  
  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category.toLowerCase()
  );

  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-10 overflow-x-auto whitespace-nowrap bg-white/50 backdrop-blur-md w-fit px-6 py-3 rounded-2xl border border-white shadow-sm">
        <Link to="/" className="hover:text-primary transition-colors font-medium">Home</Link>
        <ChevronRight size={14} className="text-slate-300" />
        <Link to="/products" className="hover:text-primary transition-colors font-medium">Products</Link>
        <ChevronRight size={14} className="text-slate-300" />
        <span className="text-slate-900 font-black uppercase tracking-wider text-[10px]">
          {searchCategory?.text || category}
        </span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Info */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="sticky top-28 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                {searchCategory?.image ? (
                  <img src={searchCategory.image} alt={category} className="w-10 h-10 object-contain" />
                ) : (
                  <LayoutGrid size={32} />
                )}
              </div>
              
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-4">
                {searchCategory?.text || category}
              </h2>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                Explore our handpicked selection of fresh {category.toLowerCase()} and high-quality essentials.
              </p>

              <div className="pt-6 border-t border-slate-50 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span>Available Items</span>
                  <span className="text-primary">{filteredProducts.length}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span>Category Status</span>
                  <span className="text-green-500">Active</span>
                </div>
              </div>
            </div>

            {/* Other Categories Link */}
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <p className="text-primary font-black text-[10px] uppercase tracking-[0.2em] mb-2">Discovery</p>
                <h4 className="text-xl font-black mb-4">Explore More Categories</h4>
                <Link to="/products" className="inline-flex items-center gap-2 text-xs font-bold bg-white text-slate-900 px-6 py-3 rounded-xl hover:bg-primary hover:text-white transition-colors">
                  View All
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div className="flex-1">
          <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-8 ml-2">
            <Sparkles size={16} />
            <span>Featured Selection</span>
          </div>

          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {filteredProducts.map((product, index) => (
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
                  <ShoppingBag size={48} />
                </div>
                <h3 className="text-2xl font-black text-slate-800">No products found</h3>
                <p className="text-slate-500 mt-2 max-w-sm">
                  We currently don't have any products in the {category} category. Check back soon!
                </p>
                <Link 
                  to="/products"
                  className="mt-8 px-8 py-3 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20"
                >
                  Browse All Products
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ProductCategory;
