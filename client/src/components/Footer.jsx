import { Link } from "react-router-dom";
import { assets, footerLinks } from "../assets/assets";
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Truck
} from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const socialIcons = {
    Instagram: <Instagram size={18} />,
    Twitter: <Twitter size={18} />,
    Facebook: <Facebook size={18} />,
    YouTube: <Youtube size={18} />,
  };

  return (
    <footer className="mt-32 bg-slate-900 text-slate-300 rounded-t-[4rem] overflow-hidden relative">
      {/* Premium Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="px-8 md:px-20 lg:px-32 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Identity */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
                <ShoppingBag size={28} />
              </div>
              <h2 className="text-3xl font-black text-white tracking-tighter">
                Grocery<span className="text-primary italic">App.</span>
              </h2>
            </Link>
            <p className="text-slate-400 leading-relaxed font-medium">
              Sourcing the world's finest organic produce and everyday essentials, delivered with artisanal care.
            </p>
            <div className="flex gap-3">
              {Object.entries(socialIcons).map(([name, icon]) => (
                <motion.a
                  key={name}
                  href="#"
                  whileHover={{ y: -4, backgroundColor: "rgba(99, 102, 241, 0.2)", color: "#6366f1" }}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center transition-all text-slate-500"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Dynamic Navigation */}
          {footerLinks && footerLinks.slice(0, 2).map((section, idx) => (
            <div key={idx}>
              <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10 opacity-50">{section.title}</h4>
              <ul className="space-y-5">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link 
                      to={link.url} 
                      className="group flex items-center gap-3 text-slate-400 hover:text-white transition-all font-bold text-sm"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/0 group-hover:bg-primary transition-all scale-0 group-hover:scale-100" />
                      {link.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Intelligence */}
          <div>
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10 opacity-50">Global Support</h4>
            <div className="space-y-6">
              <div className="p-6 bg-white/5 border border-white/5 rounded-3xl space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-white font-black text-[10px] uppercase tracking-widest">24/7 Hotline</p>
                    <p className="text-sm font-bold text-slate-400">+1 (800) GROCERY</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-white font-black text-[10px] uppercase tracking-widest">Email Concierge</p>
                    <p className="text-sm font-bold text-slate-400">hello@groceryapp.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Value Propositions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-white/5 mb-12">
          <div className="flex items-center gap-4">
            <Truck size={24} className="text-primary" />
            <p className="text-xs font-black text-white uppercase tracking-widest">Global Express Delivery</p>
          </div>
          <div className="flex items-center gap-4">
            <ShieldCheck size={24} className="text-primary" />
            <p className="text-xs font-black text-white uppercase tracking-widest">Certified Organic Sourcing</p>
          </div>
          <div className="flex items-center gap-4">
            <CreditCard size={24} className="text-primary" />
            <p className="text-xs font-black text-white uppercase tracking-widest">Secured Artisanal Payments</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">
          <p>© {new Date().getFullYear()} GroceryApp Studio. Crafted with Passion.</p>
          <div className="flex items-center gap-10">
            <a href="#" className="hover:text-primary transition-colors">Security</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
