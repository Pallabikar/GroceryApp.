import { useAppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Plus, Minus, Star, Heart, ArrowUpRight } from "lucide-react";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems, navigate } = useAppContext();
  
  if (!product) return null;

  const discountPct = product.price > product.offerPrice 
    ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onClick={() => {
        navigate(`/product/${product.category.toLowerCase()}/${product?._id}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      className="group relative bg-white rounded-[2.5rem] border border-slate-100 p-5 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 cursor-pointer overflow-hidden"
    >
      {/* Ambient Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem]" />

      {/* Badges */}
      <div className="absolute top-5 left-5 z-10 flex flex-col gap-2">
        {discountPct > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-red-500 text-white text-[9px] font-black px-3 py-1 rounded-xl shadow-lg shadow-red-500/30 uppercase tracking-widest"
          >
            -{discountPct}%
          </motion.div>
        )}
        {cartItems?.[product?._id] > 0 && (
          <div className="bg-primary text-white text-[9px] font-black px-3 py-1 rounded-xl shadow-lg shadow-primary/30 uppercase tracking-widest">
            In Cart
          </div>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={(e) => e.stopPropagation()}
        className="absolute top-5 right-5 z-10 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center text-slate-300 hover:text-red-400 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100 border border-white shadow-sm"
      >
        <Heart size={16} />
      </button>

      {/* Image Container */}
      <div className="relative aspect-square mb-5 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 to-slate-100/50 flex items-center justify-center p-6">
        <motion.img
          whileHover={{ scale: 1.12, rotate: 3 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-full h-full object-contain drop-shadow-2xl"
          src={`http://localhost:5000/images/${product.image[0]}`}
          alt={product.name}
        />
        
        {/* Quick View overlay */}
        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-all rounded-3xl flex items-end justify-center pb-4">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white bg-slate-900 px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 flex items-center gap-2">
            Quick View <ArrowUpRight size={12} />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3 relative z-10">
        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary bg-primary/5 px-3 py-1 rounded-xl">
          {product.category}
        </span>
        
        <h3 className="text-slate-800 font-black text-base line-clamp-1 group-hover:text-primary transition-colors leading-tight">
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={11}
                fill={i < 4 ? "currentColor" : "none"}
                className={i < 4 ? "text-amber-400" : "text-slate-200"}
              />
            ))}
          </div>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">4.8 (120)</span>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-xl font-black text-slate-900 leading-none">
              ${product.offerPrice.toFixed(2)}
            </span>
            {product.price > product.offerPrice && (
              <span className="text-[10px] text-slate-400 line-through font-bold mt-0.5">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          <div onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="wait">
              {!cartItems?.[product?._id] ? (
                <motion.button
                  key="add"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => addToCart(product?._id)}
                  className="flex items-center justify-center gap-1.5 bg-primary text-white px-4 py-3 rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all text-[10px] font-black uppercase tracking-widest"
                >
                  <ShoppingCart size={16} />
                  Add
                </motion.button>
              ) : (
                <motion.div 
                  key="counter"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl"
                >
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => removeFromCart(product?._id)}
                    className="w-8 h-8 flex items-center justify-center bg-white rounded-xl shadow-sm text-slate-600 hover:text-red-500 transition-colors border border-slate-100"
                  >
                    <Minus size={13} />
                  </motion.button>
                  <span className="font-black text-slate-900 min-w-[20px] text-center text-sm">
                    {cartItems[product?._id]}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => addToCart(product?._id)}
                    className="w-8 h-8 flex items-center justify-center bg-primary rounded-xl text-white hover:bg-primary/90 transition-all shadow-md"
                  >
                    <Plus size={13} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

