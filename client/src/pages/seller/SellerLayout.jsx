import { Link, NavLink, Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { 
  PlusCircle, 
  ListOrdered, 
  ShoppingBag, 
  LogOut, 
  User,
  LayoutDashboard,
  Menu,
  TrendingUp,
  Package,
  Bell,
  Search,
  Settings,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SellerLayout = () => {
  const { isSeller, setIsSeller, axios, navigate } = useAppContext();
  
  const sidebarLinks = [
    { name: "Add Product", path: "/seller", icon: <PlusCircle size={20} /> },
    {
      name: "Product List",
      path: "/seller/product-list",
      icon: <ListOrdered size={20} />,
    },
    { name: "Orders", path: "/seller/orders", icon: <ShoppingBag size={20} /> },
  ];

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/seller/logout");
      if (data.success) {
        setIsSeller(false);
        toast.success("Logged out successfully");
        navigate("/");
      }
    } catch (error) {
      toast.error("Failed to logout");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-outfit">
      {/* Top Navbar */}
      <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-8 md:px-12 sticky top-0 z-[100] shadow-sm">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-primary/40 transition-all group-hover:scale-110 group-hover:rotate-6">
              <LayoutDashboard size={28} />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-black text-slate-900 leading-none">
                Seller<span className="text-primary">Hub</span>
              </h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Control Center</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center relative group">
            <Search className="absolute left-4 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search analytics, products..." 
              className="pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all w-80 text-sm font-medium"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <button className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/5 transition-all flex items-center justify-center relative">
              <Bell size={20} />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full" />
            </button>
            <button className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/5 transition-all flex items-center justify-center">
              <Settings size={20} />
            </button>
          </div>

          <div className="h-8 w-[1px] bg-slate-100 mx-2 hidden md:block" />

          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="hidden md:text-right md:block">
              <p className="font-black text-slate-900 text-sm leading-none mb-1 group-hover:text-primary transition-colors">Admin Panel</p>
              <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">Master Account</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-tr from-primary to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 border-2 border-white p-0.5">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center overflow-hidden">
                <User size={24} className="text-primary" />
              </div>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            className="w-12 h-12 md:w-auto md:px-6 bg-red-50 text-red-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <LogOut size={18} />
            <span className="hidden lg:inline">Logout</span>
          </motion.button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-24 md:w-80 bg-white border-r border-slate-100 sticky top-24 h-[calc(100vh-6rem)] py-10 flex flex-col overflow-y-auto custom-scrollbar">
          <div className="flex-1 space-y-3 px-6">
            <p className="hidden md:block text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] ml-4 mb-6">Main Menu</p>
            {sidebarLinks.map((item) => (
              <NavLink
                to={item.path}
                key={item.name}
                end={item.path === "/seller"}
                className={({ isActive }) => `
                  flex items-center gap-4 px-5 py-4 rounded-3xl transition-all duration-500 group relative
                  ${isActive 
                    ? "bg-primary text-white shadow-2xl shadow-primary/30 translate-x-2" 
                    : "text-slate-400 hover:bg-slate-50 hover:text-primary hover:translate-x-1"}
                `}
              >
                <span className={`transition-transform duration-500 group-hover:scale-110 ${isActive ? "text-white" : ""}`}>
                  {item.icon}
                </span>
                <span className="font-black text-sm hidden md:block">{item.name}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="ml-auto w-1.5 h-1.5 bg-white rounded-full hidden md:block" 
                  />
                )}
                {!isActive && (
                  <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 hidden md:block" />
                )}
              </NavLink>
            ))}
          </div>

          <div className="px-8 mt-auto pb-10 space-y-6 hidden md:block">
            {/* Sales Widget */}
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group shadow-2xl shadow-indigo-900/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-primary backdrop-blur-md">
                    <TrendingUp size={20} />
                  </div>
                  <span className="text-[10px] font-black text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full uppercase tracking-widest">+12%</span>
                </div>
                
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Monthly Revenue</p>
                <p className="text-3xl font-black text-white">$12,840.00</p>
                
                <div className="mt-6 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "75%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-primary"
                  />
                </div>
                <p className="text-[10px] font-bold text-slate-500 mt-3 flex items-center gap-1">
                  <Package size={12} />
                  75% of goal reached
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 py-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Server Status: Optimal</p>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8 md:p-14 overflow-y-auto bg-[#F8FAFC]">
          <div className="max-w-[1400px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SellerLayout;
