import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  ChevronRight, 
  Clock, 
  CreditCard, 
  MapPin,
  Wallet,
  Receipt,
  Gift,
  GraduationCap,
  Heart,
  Handshake,
  Calendar,
  RotateCcw,
  ShoppingBag,
  ExternalLink,
  HelpCircle,
  MoreVertical,
  TrendingUp
} from "lucide-react";

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const { axios, user, navigate } = useContext(AppContext);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/user");
      if (data.success) {
        setMyOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'text-green-500';
      case 'processing': return 'text-primary';
      case 'shipped': return 'text-blue-500';
      case 'cancelled': return 'text-red-500';
      default: return 'text-slate-400';
    }
  };

  const StatusTimeline = ({ status }) => {
    const steps = ['Processing', 'Shipped', 'Delivered'];
    const currentStep = steps.findIndex(s => s.toLowerCase() === status.toLowerCase());
    
    return (
      <div className="flex items-center gap-1 mt-4">
        {steps.map((step, idx) => (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className={`flex flex-col items-center relative`}>
              <div className={`w-3 h-3 rounded-full border-2 transition-all duration-500 ${
                idx <= currentStep ? 'bg-primary border-primary scale-110 shadow-lg shadow-primary/20' : 'bg-white border-slate-200'
              }`} />
              <span className={`absolute top-5 text-[8px] font-black uppercase tracking-widest whitespace-nowrap ${
                idx <= currentStep ? 'text-primary' : 'text-slate-300'
              }`}>{step}</span>
            </div>
            {idx < steps.length - 1 && (
              <div className={`h-[2px] flex-1 mx-2 transition-all duration-500 ${
                idx < currentStep ? 'bg-primary' : 'bg-slate-100'
              }`} />
            )}
          </div>
        ))}
      </div>
    );
  };

  if (!user) return null;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* 1. Top Profile Header */}
      <div className="bg-gradient-to-br from-[#E85D75] via-[#D34E6A] to-[#8C2844] pt-12 pb-24 px-6 md:px-16 lg:px-24 xl:px-32 relative overflow-hidden rounded-b-[3rem] shadow-xl shadow-red-900/10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="max-w-[1440px] mx-auto relative z-10 flex justify-between items-start">
          <div className="text-white">
            <h1 className="text-3xl font-black mb-2">{user.name}</h1>
            <p className="text-white/80 font-medium text-sm mb-1">+91 - 9876543210</p>
            <p className="text-white/80 font-medium text-sm">{user.email}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-full text-white font-bold text-sm flex items-center gap-2 backdrop-blur-md">
              Help
            </button>
            <button className="text-white p-2 hover:bg-white/10 rounded-full transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-16 lg:px-24 xl:px-32 -mt-16 relative z-20 space-y-4">
        
        {/* 2. Membership Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xl shadow-slate-200/40 cursor-pointer hover:shadow-2xl transition-all group"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-[#E85D75] tracking-tighter">
                Premium<span className="text-slate-900">One</span>
              </h2>
              <span className="bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md">
                Active
              </span>
            </div>
            <ChevronRight className="text-slate-300 group-hover:text-primary transition-colors" />
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-emerald-500" />
            <p className="font-bold text-slate-800 text-lg">$145 saved in 120 days</p>
          </div>
          <p className="text-slate-500 text-xs font-medium mt-1">Explore all Premium One benefits</p>
        </motion.div>

        {/* 3. Quick Actions Grid */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { icon: <MapPin size={24} />, label: "Saved Address" },
            { icon: <Wallet size={24} />, label: "Payment Modes" },
            { icon: <RotateCcw size={24} />, label: "My Refunds" },
            { icon: <CreditCard size={24} />, label: "Grocery Money" },
          ].map((action, idx) => (
            <motion.button
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm hover:shadow-lg transition-all flex flex-col items-center justify-center text-center gap-3 h-28 group"
            >
              <div className="text-slate-600 group-hover:text-primary transition-colors">
                {action.icon}
              </div>
              <span className="text-[11px] font-bold text-slate-700 leading-tight">
                {action.label}
              </span>
            </motion.button>
          ))}
        </div>

        {/* 4. Vertical Action List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden"
        >
          {[
            { icon: <CreditCard size={20} />, label: "Grocery HDFC Bank Credit Card" },
            { icon: <Receipt size={20} />, label: "Account Statements" },
            { icon: <Handshake size={20} />, label: "Corporate Rewards" },
            { icon: <GraduationCap size={20} />, label: "Student Rewards" },
            { icon: <Heart size={20} />, label: "My Wishlist" },
            { icon: <Gift size={20} />, label: "Partner Rewards" },
          ].map((item, idx) => (
            <button 
              key={idx}
              className="w-full flex items-center justify-between p-5 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors group"
            >
              <div className="flex items-center gap-4 text-slate-700 group-hover:text-primary transition-colors">
                {item.icon}
                <span className="font-bold text-sm text-slate-800">{item.label}</span>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
            </button>
          ))}
        </motion.div>

        {/* 5. Past Orders Section */}
        <div className="pt-10">
          <div className="flex items-center gap-2 text-slate-900 font-black text-sm uppercase tracking-widest mb-6 px-2">
            <Package size={18} className="text-primary" />
            <span>Past Orders</span>
          </div>

          <div className="space-y-6">
            <AnimatePresence>
              {myOrders.length > 0 ? (
                myOrders.map((order, idx) => (
                  <motion.div
                    key={order._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="group relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden"
                  >
                    <div className={`h-1.5 w-full bg-slate-50 overflow-hidden`}>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: order.status.toLowerCase() === 'delivered' ? '100%' : order.status.toLowerCase() === 'shipped' ? '66%' : '33%' }}
                        className={`h-full ${getStatusColor(order.status).replace('text-', 'bg-')}`}
                      />
                    </div>

                    <div className="p-6 md:p-8">
                      <div className="flex flex-col lg:flex-row gap-8">
                        <div className="flex-1 space-y-6">
                          <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-slate-50">
                            <div className="flex items-center gap-6">
                              <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Order ID</p>
                                <p className="text-xs font-black text-slate-900 bg-slate-50 px-2 py-1 rounded-md">#{order._id.slice(-8).toUpperCase()}</p>
                              </div>
                              <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Order Date</p>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                                  <Calendar size={12} className="text-primary" />
                                  {new Date(order.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                                </div>
                              </div>
                            </div>
                            <button className="flex items-center gap-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-primary transition-colors">
                              <Receipt size={12} />
                              Invoice
                            </button>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {order.items.map((item, iIdx) => (
                              <div key={iIdx} className="flex items-center gap-3 group/item">
                                <div className="w-14 h-14 bg-slate-50 rounded-2xl p-2.5 flex items-center justify-center border border-slate-100 group-hover/item:border-primary/20 transition-colors">
                                  <img
                                    src={`http://localhost:5000/images/${item.product.image[0]}`}
                                    alt={item.product.name}
                                    className="max-w-full max-h-full object-contain drop-shadow-sm group-hover/item:scale-110 transition-transform"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <h3 className="text-xs font-bold text-slate-800 truncate">{item.product.name}</h3>
                                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Qty: {item.quantity}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="lg:w-64 space-y-6 bg-slate-50/50 p-6 rounded-3xl border border-slate-50">
                          <div>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Delivery Status</p>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${getStatusColor(order.status).replace('text-', 'bg-')} animate-pulse`} />
                              <span className={`text-sm font-black uppercase tracking-wider ${getStatusColor(order.status)}`}>
                                {order.status}
                              </span>
                            </div>
                            <StatusTimeline status={order.status} />
                          </div>

                          <div className="pt-6 border-t border-slate-100 space-y-4">
                            <div className="flex justify-between items-end">
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Amount Paid</p>
                              <p className="text-xl font-black text-slate-900">${order.amount.toFixed(2)}</p>
                            </div>
                            <div className="flex gap-2">
                              <button 
                                className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-colors flex items-center justify-center gap-2"
                              >
                                <RotateCcw size={12} />
                                Reorder
                              </button>
                              <button 
                                onClick={() => navigate(`/product/${order.items[0].product.category.toLowerCase()}/${order.items[0].product._id}`)}
                                className="w-10 h-10 bg-white border border-slate-100 text-slate-400 rounded-xl flex items-center justify-center hover:text-primary transition-colors shadow-sm shrink-0"
                              >
                                <ExternalLink size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-slate-100 shadow-sm px-6"
                >
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-200">
                    <ShoppingBag size={40} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-2">No orders yet</h3>
                  <p className="text-slate-500 mt-2 max-w-xs text-sm leading-relaxed mx-auto">
                    Your order history is currently empty. Start exploring our fresh collection!
                  </p>
                  <button 
                    onClick={() => navigate('/products')}
                    className="mt-8 px-8 py-3 bg-primary text-white font-black text-sm rounded-2xl shadow-xl shadow-primary/30 flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    Browse Products
                    <ChevronRight size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
