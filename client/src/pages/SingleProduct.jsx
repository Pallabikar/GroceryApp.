import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Star, 
  ShoppingCart, 
  ChevronRight, 
  CheckCircle2, 
  Truck, 
  ShieldCheck,
  RotateCcw,
  Heart,
  Share2,
  ArrowLeft,
  Zap
} from "lucide-react";
import ProductCard from "../components/ProductCard";

const SingleProduct = () => {
  const { products, navigate, addToCart } = useAppContext();
  const { id } = useParams();
  const [thumbnail, setThumbnail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  const product = products.find((p) => p._id === id);

  useEffect(() => {
    if (products.length > 0 && product) {
      const filtered = products
        .filter((p) => p.category === product.category && p._id !== product._id)
        .slice(0, 5);
      setRelatedProducts(filtered);
    }
  }, [products, product]);

  useEffect(() => {
    if (product) setThumbnail(product.image[0]);
  }, [product]);

  if (!product) return null;

  const discount = product.price > product.offerPrice
    ? Math.round(((product.price - product.offerPrice) / product.price) * 100)
    : 0;

  return (
    <div className="py-10">
      {/* Premium Breadcrumb */}
      <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-12 overflow-x-auto whitespace-nowrap">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 hover:text-primary transition-colors">
          <ArrowLeft size={14} />
          Back
        </button>
        <ChevronRight size={12} />
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
        <ChevronRight size={12} />
        <Link to={`/products/${product.category.toLowerCase()}`} className="hover:text-primary transition-colors text-primary">
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 truncate max-w-[150px]">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-20">
        {/* Premium Image Gallery */}
        <div className="flex-1 flex flex-col md:flex-row gap-6">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 order-2 md:order-1">
            {product.image.map((image, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setThumbnail(image)}
                className={`w-20 h-20 rounded-2xl overflow-hidden cursor-pointer border-2 transition-all p-2 ${
                  thumbnail === image 
                    ? "border-primary shadow-xl shadow-primary/20 bg-primary/5" 
                    : "border-slate-100 bg-slate-50 hover:border-slate-200"
                }`}
              >
                <img
                  className="w-full h-full object-contain"
                  src={`http://localhost:5000/images/${image}`}
                  alt={product.name}
                />
              </motion.div>
            ))}
          </div>

          {/* Main Image */}
          <div className="flex-1 order-1 md:order-2 relative group">
            <motion.div 
              className="aspect-square bg-gradient-to-br from-slate-50 to-slate-100/60 rounded-[3.5rem] p-12 flex items-center justify-center border border-slate-100 shadow-xl shadow-slate-200/30 overflow-hidden"
            >
              {/* Ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <AnimatePresence mode="wait">
                <motion.img
                  key={thumbnail}
                  initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="relative z-10 max-w-full max-h-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.15)]"
                  src={`http://localhost:5000/images/${thumbnail}`}
                  alt={product.name}
                />
              </AnimatePresence>

              {/* Discount floating badge */}
              {discount > 0 && (
                <div className="absolute top-6 right-6 bg-red-500 text-white text-xs font-black px-4 py-2 rounded-2xl shadow-xl shadow-red-500/30 uppercase tracking-widest">
                  -{discount}% OFF
                </div>
              )}
            </motion.div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-4">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-red-400 hover:border-red-100 hover:bg-red-50/50 transition-all shadow-sm">
                <Heart size={16} />
                Wishlist
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary hover:border-primary/20 hover:bg-primary/5 transition-all shadow-sm">
                <Share2 size={16} />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Product Detail Panel */}
        <div className="flex-1 space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 bg-primary/8 text-primary px-5 py-2 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em]">
              <CheckCircle2 size={14} />
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.05] tracking-tight">
              {product.name}
            </h1>
            
            {/* Rating Row */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-2xl">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < 4 ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"} />
                ))}
                <span className="text-xs font-black text-amber-700 ml-1">4.8</span>
              </div>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">128 Verified Reviews</span>
              {product.inStock ? (
                <span className="flex items-center gap-1.5 text-green-600 text-xs font-black uppercase tracking-widest bg-green-50 px-4 py-2 rounded-2xl">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  In Stock
                </span>
              ) : (
                <span className="text-red-500 text-xs font-black uppercase tracking-widest bg-red-50 px-4 py-2 rounded-2xl">Out of Stock</span>
              )}
            </div>
          </div>

          {/* Price Architecture */}
          <div className="bg-gradient-to-br from-slate-50 to-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3">Price Architecture</p>
            <div className="flex items-end gap-6">
              <span className="text-5xl font-black text-slate-900 tracking-tighter leading-none">
                ${product.offerPrice.toFixed(2)}
              </span>
              {product.price > product.offerPrice && (
                <div className="flex flex-col pb-1 gap-1">
                  <span className="text-slate-300 line-through font-bold text-xl">${product.price.toFixed(2)}</span>
                  <span className="text-xs font-black text-green-600 bg-green-50 px-3 py-1 rounded-xl uppercase tracking-wider">
                    You save ${(product.price - product.offerPrice).toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="font-black text-slate-900 text-[10px] uppercase tracking-[0.3em] flex items-center gap-2">
              <CheckCircle2 size={14} className="text-primary" />
              Product Details
            </h3>
            <ul className="space-y-3">
              {product.description.map((desc, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-4 text-slate-600 text-sm font-medium"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>
                  {desc}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => addToCart(product._id)}
              className="py-5 bg-slate-100 text-slate-900 font-black rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.2em]"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 25px 50px rgba(99,102,241,0.4)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                addToCart(product._id);
                navigate("/cart");
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative py-5 bg-primary text-white font-black rounded-2xl shadow-2xl shadow-primary/30 hover:bg-primary/90 transition-all flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.2em] overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
              <Zap size={18} />
              Buy Now
            </motion.button>
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
            {[
              { icon: <Truck size={22} />, label: "Free Delivery", sub: "On all orders" },
              { icon: <ShieldCheck size={22} />, label: "100% Secure", sub: "Encrypted checkout" },
              { icon: <RotateCcw size={22} />, label: "Easy Returns", sub: "7-day policy" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-2 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="text-primary">{item.icon}</div>
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-wider">{item.label}</span>
                <span className="text-[9px] text-slate-400 font-medium">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-32">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-3">From the same collection</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tighter">
                You May Also <span className="text-primary italic">Like.</span>
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {relatedProducts.map((p, index) => (
              <motion.div
                key={p._id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SingleProduct;

