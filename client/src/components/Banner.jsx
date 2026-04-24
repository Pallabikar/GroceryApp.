import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Clock, Star } from "lucide-react";

const Banner = () => {
  return (
    <div className="relative overflow-hidden rounded-[3.5rem] mt-32 mb-20 group">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1, filter: "blur(10px)" }}
          animate={{ scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          src={assets.main_banner_bg}
          alt="Premium Grocery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
      </div>

      <div className="relative z-10 grid lg:grid-cols-2 items-center min-h-[600px] lg:min-h-[700px] px-8 md:px-20 py-16">
        <div className="space-y-8 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary rounded-full font-black text-[10px] uppercase tracking-[0.2em]"
          >
            <Sparkles size={14} className="animate-pulse" />
            <span>The Artisanal Grocery Experience</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tighter"
          >
            Freshness <br />
            <span className="text-primary italic relative">
              Redefined.
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
              </svg>
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-200 text-lg md:text-xl max-w-md leading-relaxed font-medium"
          >
            Sourcing the world's finest organic produce and everyday essentials, delivered with artisanal care to your doorstep.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-6"
          >
            <Link
              to="/products"
              className="group relative flex items-center gap-3 px-10 py-5 bg-primary text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-2xl shadow-primary/40 hover:shadow-primary/60 transition-all hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
              <span>Start Shopping</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <div className="flex items-center gap-4 px-6 py-4 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center">
                    <Star size={14} className="text-amber-400 fill-amber-400" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="text-white font-black text-[10px] uppercase tracking-widest leading-none">4.9/5 Rating</p>
                <p className="text-slate-400 text-[10px] font-bold mt-1">From 10k+ Customers</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Feature Cards */}
        <div className="hidden lg:grid grid-cols-2 gap-6 relative">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="p-8 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl mt-12"
          >
            <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6">
              <Clock size={28} />
            </div>
            <h3 className="text-white font-black text-lg mb-2">Instant Delivery</h3>
            <p className="text-slate-400 text-sm font-medium">Under 30 minutes, every single time.</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="p-8 bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl"
          >
            <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center text-green-400 mb-6">
              <ShieldCheck size={28} />
            </div>
            <h3 className="text-white font-black text-lg mb-2">100% Organic</h3>
            <p className="text-slate-400 text-sm font-medium">Certified fresh from local farmers.</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Stats Strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-md border-t border-white/5 px-20 py-6 hidden xl:flex items-center justify-between">
        {['Premium Quality', 'Secured Payments', 'Eco-Friendly Packing', '24/7 Support'].map((stat, i) => (
          <div key={i} className="flex items-center gap-3 text-white/40 font-black text-[10px] uppercase tracking-[0.3em]">
            <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-lg shadow-primary/50" />
            {stat}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;
