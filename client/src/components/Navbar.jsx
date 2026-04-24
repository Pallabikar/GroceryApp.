import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  ShoppingCart, 
  LogOut, 
  ShoppingBag, 
  Menu, 
  X,
  ChevronDown,
  Sparkles,
  SearchX
} from "lucide-react";
import toast from "react-hot-toast";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  
  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    setSearchQuery,
    cartCount,
    axios,
  } = useAppContext();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        setUser(null);
        navigate("/");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Marketplace", path: "/products" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-16 lg:px-24 xl:px-32 py-6 ${
        scrolled ? "py-4" : "py-8"
      }`}
    >
      {/* Floating Glass Container */}
      <div 
        className={`max-w-[1440px] mx-auto flex items-center justify-between px-8 py-4 rounded-[2rem] transition-all duration-500 border ${
          scrolled 
          ? "bg-white/80 backdrop-blur-2xl border-white/40 shadow-2xl shadow-indigo-900/5" 
          : "bg-white border-slate-100 shadow-sm"
        }`}
      >
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
            <ShoppingBag size={28} />
          </div>
          <div className="flex flex-col -space-y-1">
            <h2 className="text-2xl font-black tracking-tighter text-slate-900">
              Grocery<span className="text-primary italic">App.</span>
            </h2>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">Artisanal Market</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-12">
          <div className="flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-primary ${
                    isActive ? "text-primary" : "text-slate-500"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="nav-glow"
                        className="absolute -bottom-2 left-0 right-0 h-1 bg-primary rounded-full shadow-[0_0_12px_rgba(99,102,241,0.6)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="h-8 w-px bg-slate-100" />

          {/* Premium Search Interaction */}
          <div className="flex items-center gap-6">
            <div className={`relative flex items-center transition-all duration-500 ${searchFocused ? "w-80" : "w-64"}`}>
              <div className={`absolute inset-0 bg-slate-100 rounded-2xl transition-all ${searchFocused ? "ring-2 ring-primary/20 bg-white" : ""}`} />
              <Search 
                size={18} 
                className={`absolute left-5 transition-colors ${searchFocused ? "text-primary" : "text-slate-400"}`} 
              />
              <input
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    navigate('/products');
                    setSearchFocused(false);
                  }
                }}
                className="relative z-10 w-full pl-14 pr-12 py-3.5 bg-transparent outline-none text-[11px] font-bold text-slate-900 placeholder-slate-400 uppercase tracking-widest"
                type="text"
                placeholder="Find fresh picks..."
              />
              {searchFocused && (
                <button className="absolute right-4 z-10 text-slate-300 hover:text-primary transition-colors">
                  <SearchX size={16} />
                </button>
              )}
            </div>

            {/* Icons Stack */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "#f8fafc" }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate("/cart")}
                className="relative p-3 rounded-2xl transition-colors border border-transparent hover:border-slate-100"
              >
                <ShoppingCart size={22} className="text-slate-700" />
                <AnimatePresence>
                  {cartCount() > 0 && (
                    <motion.span
                      initial={{ scale: 0, y: 5 }}
                      animate={{ scale: 1, y: 0 }}
                      className="absolute -top-1 -right-1 text-[9px] font-black text-white bg-primary w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-primary/40 border-2 border-white"
                    >
                      {cartCount()}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {user ? (
                <div className="relative group">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-3 cursor-pointer bg-slate-50 p-1.5 pr-4 rounded-2xl border border-slate-100 group-hover:border-primary/20 transition-all"
                  >
                    <img src={assets.profile_icon} alt="profile" className="w-9 h-9 rounded-xl object-cover shadow-sm" />
                    <div className="flex flex-col -space-y-1">
                      <span className="text-[10px] font-black text-slate-900 truncate max-w-[80px]">{user.name}</span>
                      <span className="text-[8px] font-bold text-primary uppercase tracking-widest">Premium</span>
                    </div>
                    <ChevronDown size={14} className="text-slate-400 group-hover:rotate-180 transition-transform duration-500" />
                  </motion.div>
                  
                  <div className="absolute top-full right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[2rem] py-3 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-500 z-50 transform translate-y-4 group-hover:translate-y-0 p-2">
                    <button
                      onClick={() => navigate("/my-orders")}
                      className="w-full flex items-center gap-4 px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-700 hover:bg-primary/5 hover:text-primary rounded-2xl transition-all"
                    >
                      <ShoppingBag size={18} />
                      My Purchases
                    </button>
                    <button 
                      onClick={logout}
                      className="w-full flex items-center gap-4 px-5 py-4 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                    >
                      <LogOut size={18} />
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowUserLogin(true)}
                  className="px-10 py-4 bg-slate-900 text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-indigo-900/20 hover:bg-primary transition-all flex items-center gap-2"
                >
                  <Sparkles size={14} />
                  Login
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <button onClick={() => navigate("/cart")} className="relative p-3 bg-slate-100 rounded-xl">
            <ShoppingCart size={22} className="text-slate-700" />
            {cartCount() > 0 && (
              <span className="absolute -top-1 -right-1 text-[9px] font-black text-white bg-primary w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                {cartCount()}
              </span>
            )}
          </button>
          <button 
            onClick={() => setOpen(!open)}
            className="p-3 bg-slate-900 text-white rounded-xl shadow-xl shadow-indigo-900/20"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="lg:hidden absolute top-full left-6 right-6 mt-4 bg-white/95 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-[2.5rem] overflow-hidden z-50 p-4"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  onClick={() => setOpen(false)}
                  to={link.path}
                  className="px-8 py-5 text-sm font-black uppercase tracking-widest text-slate-700 hover:bg-primary/5 hover:text-primary rounded-2xl transition-all"
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="relative flex items-center bg-slate-100 px-6 py-5 rounded-2xl mt-2 mx-2">
                <Search size={18} className="text-slate-400" />
                <input
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      navigate('/products');
                      setOpen(false);
                    }
                  }}
                  className="ml-3 w-full bg-transparent outline-none text-[11px] font-bold uppercase tracking-widest"
                  type="text"
                  placeholder="Search Marketplace..."
                />
              </div>

              {user ? (
                <div className="flex flex-col gap-2 pt-4 mt-2 border-t border-slate-50">
                  <Link 
                    to="/my-orders" 
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-700"
                  >
                    <ShoppingBag size={20} />
                    Orders
                  </Link>
                  <button 
                    onClick={logout}
                    className="flex items-center gap-4 px-8 py-5 text-[10px] font-black uppercase tracking-widest text-red-500"
                  >
                    <LogOut size={20} />
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setOpen(false);
                    setShowUserLogin(true);
                  }}
                  className="w-full mt-4 py-6 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-indigo-900/20"
                >
                  Login Access
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
