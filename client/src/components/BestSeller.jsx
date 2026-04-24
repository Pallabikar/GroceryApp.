import { useAppContext } from "../context/AppContext";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const BestSeller = () => {
  const { products } = useAppContext();
  const inStockProducts = products.filter((p) => p.inStock).slice(0, 10);

  return (
    <section className="py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-4"
          >
            <TrendingUp size={14} />
            <span>Community Favourites</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-[0.95] tracking-tighter"
          >
            Best <span className="text-primary italic">Sellers.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 mt-4 font-medium max-w-sm"
          >
            The most loved products, hand-picked by our community of artisanal food enthusiasts.
          </motion.p>
        </div>

        <motion.div whileHover={{ x: 6 }}>
          <Link
            to="/products"
            className="flex items-center gap-3 text-primary font-black text-[11px] uppercase tracking-[0.2em] group"
          >
            View All
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {inStockProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {inStockProducts.map((product, index) => (
            <motion.div
              key={product._id || index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-slate-50/50 rounded-[3.5rem] border border-slate-100">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <TrendingUp size={36} className="text-slate-200" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">The shelves are being stocked</h3>
          <p className="text-slate-400 mt-2 font-medium">Check back soon for our curated selection.</p>
        </div>
      )}
    </section>
  );
};

export default BestSeller;
