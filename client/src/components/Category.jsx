import { categories } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { motion } from "framer-motion";
import { ArrowRight, Grid3X3 } from "lucide-react";

const Category = () => {
  const { navigate } = useAppContext();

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
            <Grid3X3 size={14} />
            <span>Artisanal Sections</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-slate-900 leading-[0.95] tracking-tighter"
          >
            Shop by <span className="text-primary italic">Category.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 mt-4 font-medium max-w-sm"
          >
            Curated collections of the world's finest fresh produce and everyday essentials.
          </motion.p>
        </div>
        <motion.button 
          whileHover={{ x: 6 }}
          onClick={() => navigate("/products")}
          className="flex items-center gap-3 text-primary font-black text-[11px] uppercase tracking-[0.2em] group"
        >
          All Categories
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
      >
        {categories.map((category, index) => (
          <motion.div
            key={index}
            variants={{ hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
            whileHover={{ y: -10, scale: 1.04 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group cursor-pointer relative rounded-[2.5rem] overflow-hidden aspect-[3/4] flex flex-col items-center justify-between p-6 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-shadow duration-500"
            style={{ backgroundColor: category.bgColor }}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {/* Shimmer overlay */}
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-500 rounded-[2.5rem]" />
            
            {/* Background circle */}
            <div 
              className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-30 group-hover:scale-[3] transition-transform duration-700"
              style={{ backgroundColor: category.bgColor }}
            />

            {/* Product Image */}
            <div className="relative z-10 flex-1 flex items-center justify-center w-full">
              <motion.img
                whileHover={{ rotate: 8, scale: 1.15 }}
                transition={{ type: "spring", stiffness: 300 }}
                src={category.image}
                alt={category.text}
                className="w-20 h-20 object-contain drop-shadow-xl"
              />
            </div>

            {/* Category Name */}
            <div className="relative z-10 w-full">
              <p className="text-xs font-black text-slate-800 text-center uppercase tracking-wider leading-tight">
                {category.text}
              </p>
              <div className="w-6 h-0.5 bg-slate-800/30 mx-auto mt-2 rounded-full group-hover:w-12 group-hover:bg-primary transition-all duration-300" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Category;

