import Banner from "../components/Banner";
import BestSeller from "../components/BestSeller";
import Category from "../components/Category";
import NewsLetter from "../components/NewsLetter";
import Testimonials from "../components/Testimonials";
import { features } from "../assets/assets";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div>
      <Banner />

      {/* Premium Trust-Badge Strip */}
      <section className="relative -mt-8 z-10 mb-12">
        <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-slate-200/40 px-4 py-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ backgroundColor: "rgba(99,102,241,0.02)" }}
                className="flex items-center gap-5 px-8 py-7 rounded-3xl group cursor-default transition-colors"
              >
                <div className="w-14 h-14 bg-primary/8 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  <img src={feature.icon} alt={feature.title} className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-sm tracking-tight">{feature.title}</h4>
                  <p className="text-[11px] text-slate-400 font-medium mt-0.5 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="space-y-4">
        <Category />

        {/* Divider */}
        <div className="flex items-center gap-6 py-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          <div className="w-2 h-2 bg-primary/30 rounded-full" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        <BestSeller />
        <Testimonials />
        <NewsLetter />
      </div>
    </div>
  );
};

export default Home;
