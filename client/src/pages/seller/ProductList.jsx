import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  ToggleLeft, 
  ToggleRight, 
  DollarSign, 
  Tag, 
  Search,
  MoreVertical,
  CheckCircle2,
  XCircle,
  Filter,
  ArrowUpRight,
  TrendingDown,
  Trash2,
  Edit3,
  Box
} from "lucide-react";
import { useState } from "react";

const ProductList = () => {
  const { products, fetchProducts, axios } = useAppContext();
  const [searchQuery, setSearchQuery] = useState("");

  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post("/api/product/stock", { id, inStock });
      if (data.success) {
        fetchProducts();
        toast.success(inStock ? "Product back in stock!" : "Product marked out of stock");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-3"
          >
            <Box size={16} />
            <span>Inventory System</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            Product <span className="text-primary text-gradient">Inventory</span>
          </h2>
          <p className="text-slate-500 mt-2 max-w-lg">
            Manage your digital shelf. Track stock levels, pricing accuracy, and product visibility across the marketplace.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative group flex-1 min-w-[300px]">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or category..." 
              className="pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all w-full shadow-xl shadow-slate-200/40 text-sm font-medium"
            />
          </div>
          <button className="w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/20 transition-all shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Analytics Mini-Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Items", value: products.length, icon: <Package />, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Out of Stock", value: products.filter(p => !p.inStock).length, icon: <XCircle />, color: "text-red-500", bg: "bg-red-50" },
          { label: "Market Value", value: `$${products.reduce((acc, p) => acc + p.offerPrice, 0).toLocaleString()}`, icon: <TrendingDown />, color: "text-green-500", bg: "bg-green-50" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6"
          >
            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="pl-10 pr-6 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Catalog</th>
                <th className="px-6 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Domain</th>
                <th className="px-6 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Price Architecture</th>
                <th className="px-6 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Stock Status</th>
                <th className="pl-6 pr-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, idx) => (
                  <motion.tr 
                    key={product._id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="hover:bg-slate-50/50 transition-all group"
                  >
                    <td className="pl-10 pr-6 py-6">
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-white rounded-3xl p-3 flex items-center justify-center border border-slate-100 shadow-sm group-hover:scale-105 transition-transform duration-500 relative">
                          <img
                            src={`http://localhost:5000/images/${product.image[0]}`}
                            alt={product.name}
                            className="max-w-full max-h-full object-contain drop-shadow-md"
                          />
                          {!product.inStock && (
                            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] rounded-3xl flex items-center justify-center">
                              <XCircle className="text-red-500" size={24} />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-black text-slate-900 text-lg tracking-tight group-hover:text-primary transition-colors">{product.name}</p>
                          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-1">SKU: {product._id.slice(-8).toUpperCase()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-black text-slate-900">${product.offerPrice.toFixed(2)}</span>
                          <ArrowUpRight size={14} className="text-green-500" />
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold line-through tracking-tighter">WAS ${product.price.toFixed(2)}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <button
                        onClick={() => toggleStock(product._id, !product.inStock)}
                        className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl text-[10px] font-black transition-all border ${
                          product.inStock 
                            ? "bg-green-50/50 text-green-600 border-green-100 hover:bg-green-500 hover:text-white" 
                            : "bg-red-50/50 text-red-500 border-red-100 hover:bg-red-500 hover:text-white"
                        }`}
                      >
                        {product.inStock ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        {product.inStock ? "AVAILABLE" : "SOLD OUT"}
                      </button>
                    </td>
                    <td className="pl-6 pr-10 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-3 bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all">
                          <Edit3 size={18} />
                        </button>
                        <button className="p-3 bg-red-50 text-red-400 hover:text-white hover:bg-red-500 rounded-xl transition-all">
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <div className="group-hover:hidden">
                        <MoreVertical className="text-slate-200 ml-auto" size={20} />
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="py-32 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
              <Package size={40} />
            </div>
            <h3 className="text-2xl font-black text-slate-900">No products found</h3>
            <p className="text-slate-500 mt-2">Adjust your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
