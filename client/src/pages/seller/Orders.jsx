import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  MapPin, 
  Calendar, 
  CreditCard, 
  User, 
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Truck,
  Inbox,
  ShoppingBag,
  ExternalLink,
  Phone,
  ArrowUpRight
} from "lucide-react";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const { axios } = useContext(AppContext);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/seller");
      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-green-500 text-white shadow-green-200';
      case 'shipped': return 'bg-primary text-white shadow-indigo-200';
      case 'processing': return 'bg-blue-500 text-white shadow-blue-200';
      case 'cancelled': return 'bg-red-500 text-white shadow-red-200';
      default: return 'bg-slate-400 text-white shadow-slate-200';
    }
  };

  const tabs = [
    { id: "all", label: "All Orders", icon: <Inbox size={16} /> },
    { id: "processing", label: "Processing", icon: <Clock size={16} /> },
    { id: "shipped", label: "Shipped", icon: <Truck size={16} /> },
    { id: "delivered", label: "Delivered", icon: <CheckCircle2 size={16} /> },
  ];

  const filteredOrders = activeTab === "all" 
    ? orders 
    : orders.filter(o => (o.status || 'processing').toLowerCase() === activeTab);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-3"
          >
            <ShoppingBag size={16} />
            <span>Fulfillment Center</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            Order <span className="text-primary text-gradient">Management</span>
          </h2>
          <p className="text-slate-500 mt-2 max-w-lg">
            Review, track, and fulfill customer requests. Maintain high service standards with real-time status updates.
          </p>
        </div>

        {/* Tab System */}
        <div className="flex items-center gap-2 bg-white p-2 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab.id 
                ? "bg-slate-900 text-white shadow-lg" 
                : "text-slate-400 hover:text-primary hover:bg-primary/5"
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === tab.id && (
                <span className="ml-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[8px]">
                  {tab.id === "all" ? orders.length : orders.filter(o => (o.status || 'processing').toLowerCase() === tab.id).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8">
        <AnimatePresence mode="popLayout">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order, idx) => (
              <motion.div
                key={order._id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/30 overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
              >
                <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr_1fr_0.8fr] items-center gap-10 p-10">
                  {/* Order Items & ID */}
                  <div className="flex gap-8">
                    <div className="relative shrink-0">
                      <div className="w-24 h-24 bg-slate-50 rounded-[2rem] p-4 flex items-center justify-center border border-slate-100 group-hover:scale-105 transition-transform duration-500">
                        <img
                          className="max-w-full max-h-full object-contain drop-shadow-md"
                          src={`http://localhost:5000/images/${order.items[0].product.image[0]}`}
                          alt="Order Item"
                        />
                      </div>
                      {order.items.length > 1 && (
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full border-4 border-white flex items-center justify-center text-[10px] font-black text-white shadow-lg">
                          +{order.items.length - 1}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 py-1">
                      <div className="flex flex-col gap-1.5">
                        {order.items.slice(0, 2).map((item, iIdx) => (
                          <p key={iIdx} className="font-black text-slate-800 text-lg leading-none tracking-tight truncate">
                            {item.product.name} 
                            <span className="text-primary ml-2 text-sm font-bold">x{item.quantity}</span>
                          </p>
                        ))}
                        {order.items.length > 2 && <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">... and more items</p>}
                      </div>
                      <div className="flex items-center gap-4 mt-4">
                        <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-md uppercase tracking-[0.1em]">
                          #{order._id.slice(-8).toUpperCase()}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] font-black text-slate-300">
                          <Calendar size={12} />
                          {new Date(order.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recipient Intelligence */}
                  <div className="space-y-4 py-2 border-l border-slate-50 pl-10 hidden xl:block">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <User size={14} className="text-primary" />
                      Recipient Detail
                    </div>
                    <div>
                      <p className="font-black text-slate-900">{order.address.firstName} {order.address.lastName}</p>
                      <div className="flex items-start gap-1 text-slate-500 text-xs mt-2 leading-relaxed">
                        <MapPin size={14} className="shrink-0 mt-0.5 text-slate-300" />
                        <span className="truncate max-w-[180px]">{order.address.street}, {order.address.city}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400 text-[10px] mt-2 font-bold">
                        <Phone size={10} />
                        {order.address.phone}
                      </div>
                    </div>
                  </div>

                  {/* Financial Overview */}
                  <div className="space-y-4 py-2 border-l border-slate-50 pl-10 hidden xl:block">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      <CreditCard size={14} className="text-primary" />
                      Financial Summary
                    </div>
                    <div>
                      <div className="flex items-end gap-1">
                        <p className="font-black text-3xl text-slate-900 leading-none">${order.amount.toFixed(2)}</p>
                        <ArrowUpRight size={16} className="text-green-500 mb-1" />
                      </div>
                      <div className="flex items-center gap-3 mt-4">
                        <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[9px] font-black uppercase tracking-widest">{order.paymentType}</span>
                        <div className="flex items-center gap-1.5">
                          <div className={`w-2 h-2 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-amber-500'} shadow-lg shadow-current/20`} />
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                            {order.isPaid ? 'PAID' : 'PENDING'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Workflow Execution */}
                  <div className="flex flex-col gap-4 pl-0 xl:pl-10">
                    <div className={`px-6 py-3 rounded-2xl text-[10px] font-black text-center uppercase tracking-widest shadow-xl ${getStatusColor(order.status)}`}>
                      {order.status || 'Processing'}
                    </div>
                    <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-all flex items-center justify-center gap-3 group shadow-2xl shadow-indigo-900/10">
                      Manage Order
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform ml-auto opacity-50" />
                    </button>
                    <button className="text-[10px] font-black text-slate-400 hover:text-primary transition-colors flex items-center justify-center gap-2">
                      <ExternalLink size={12} />
                      View Invoice
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-32 bg-white rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/20">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 text-slate-200">
                <Inbox size={48} />
              </div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">No orders in this queue</h3>
              <p className="text-slate-500 mt-3 max-w-sm mx-auto leading-relaxed">
                Your fulfillment queue is currently clear for this category. Check other statuses or wait for new customer requests.
              </p>
              <button className="mt-10 px-8 py-4 bg-primary/10 text-primary rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                Refresh Dashboard
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Orders;
