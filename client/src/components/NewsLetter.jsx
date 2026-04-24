import { motion } from "framer-motion";
import { Send, Bell, Sparkles, ShieldCheck } from "lucide-react";

const NewsLetter = () => {
  return (
    <section className="my-32">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden bg-slate-900 rounded-[4rem] p-12 md:p-24 shadow-2xl shadow-indigo-900/20 group"
      >
        {/* Dynamic Background Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px] group-hover:bg-primary/30 transition-colors duration-1000" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-[120px]" />

        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-primary font-black text-[10px] uppercase tracking-[0.2em]"
            >
              <Sparkles size={14} />
              <span>Exclusive Marketplace Access</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-black text-white leading-[0.95] tracking-tighter">
              Join the <span className="text-primary italic">Artisanal</span> <br />
              Movement.
            </h2>
            
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium max-w-lg mx-auto lg:mx-0">
              Be the first to receive curated seasonal picks, artisanal recipes, and member-only flash sales.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-slate-300 font-black text-[10px] uppercase tracking-widest">No Spam, Ever</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary">
                  <Bell size={20} />
                </div>
                <span className="text-slate-300 font-black text-[10px] uppercase tracking-widest">Weekly Drops</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <form 
              onSubmit={(e) => e.preventDefault()}
              className="relative bg-white/5 backdrop-blur-3xl p-3 rounded-[2.5rem] border border-white/10 shadow-2xl space-y-3"
            >
              <div className="relative group">
                <input
                  className="w-full bg-white/5 text-white placeholder-slate-500 px-8 py-6 rounded-[2rem] outline-none border border-transparent focus:border-primary/50 transition-all font-medium text-lg"
                  type="email"
                  placeholder="Your premium email"
                  required
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-6 bg-primary text-white font-black text-sm uppercase tracking-[0.2em] rounded-[2rem] hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 group/btn overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                <span>Request Invite</span>
                <Send size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
              </motion.button>
            </form>
            
            {/* Trust badge */}
            <p className="text-center mt-6 text-slate-500 font-bold text-[10px] uppercase tracking-widest">
              Join 50,000+ grocery enthusiasts
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default NewsLetter;
