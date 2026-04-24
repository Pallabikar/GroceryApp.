import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trash2, 
  ShoppingBag, 
  ArrowLeft, 
  ChevronRight, 
  MapPin, 
  CreditCard,
  Truck,
  Plus,
  Minus,
  Wallet,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  Clock
} from "lucide-react";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    navigate,
    cartCount,
    totalCartAmount,
    cartItems,
    setCartItems,
    removeFromCart,
    updateCartItem,
    axios,
    user,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [address, setAddress] = useState([]);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const getCart = () => {
    let tempArray = [];
    for (const key in cartItems) {
      const product = products.find((product) => product._id === key);
      if (product) {
        tempArray.push({ ...product, quantity: cartItems[key] });
      }
    }
    setCartArray(tempArray);
  };

  const getAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");
      if (data.success) {
        setAddress(data.addresses);
        if (data.addresses.length > 0 && !selectedAddress) {
          setSelectedAddress(data.addresses[0]);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) getAddress();
  }, [user]);

  useEffect(() => {
    if (products.length > 0 && cartItems) getCart();
  }, [products, cartItems]);

  const placeOrder = async () => {
    try {
      if (!selectedAddress) return toast.error("Please select a delivery address");
      setIsPlacingOrder(true);
      
      if (paymentOption === "COD") {
        const { data } = await axios.post("/api/order/cod", {
          items: cartArray.map((item) => ({
            product: item._id,
            quantity: item.quantity,
          })),
          address: selectedAddress._id,
        });
        if (data.success) {
          toast.success("Order placed successfully!");
          setCartItems({});
          navigate("/my-orders");
        } else {
          toast.error(data.message);
        }
      } else {
        toast.error("Online payment is currently being integrated.");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (cartCount() === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-40 text-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-8 text-slate-200 border-4 border-white shadow-xl"
        >
          <ShoppingBag size={56} />
        </motion.div>
        <h2 className="text-4xl font-black text-slate-900 mb-4">Your cart feels lonely</h2>
        <p className="text-slate-500 mb-10 max-w-sm leading-relaxed">It seems you haven't added any fresh items to your basket yet. Let's find something delicious!</p>
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/products")}
          className="px-12 py-5 bg-primary text-white font-black rounded-3xl shadow-2xl shadow-primary/30 flex items-center gap-3"
        >
          Start Shopping
          <ChevronRight size={20} />
        </motion.button>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Cart Items Section */}
        <div className="flex-1">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                Your <span className="text-primary text-gradient">Checkout</span>
              </h1>
              <p className="text-slate-500 mt-2">Review your fresh selections before we deliver them.</p>
            </div>
            <div className="bg-slate-900 text-white px-5 py-2.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl">
              <ShoppingBag size={14} className="text-primary" />
              {cartCount()} Items
            </div>
          </div>

          <div className="space-y-6">
            <AnimatePresence>
              {cartArray.map((product, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  key={product._id}
                  className="group relative flex items-center gap-8 p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all"
                >
                  <div 
                    onClick={() => navigate(`/product/${product.category.toLowerCase()}/${product._id}`)}
                    className="w-32 h-32 flex-shrink-0 bg-slate-50 rounded-3xl p-5 cursor-pointer flex items-center justify-center group-hover:scale-105 transition-transform duration-500 border border-slate-50 shadow-inner"
                  >
                    <img
                      className="max-w-full max-h-full object-contain drop-shadow-2xl"
                      src={`http://localhost:5000/images/${product.image[0]}`}
                      alt={product.name}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1 block">
                          {product.category}
                        </span>
                        <h3 className="text-xl font-bold text-slate-900 truncate mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                        <div className="flex items-center gap-3 text-sm text-slate-400 font-medium">
                          <span className="flex items-center gap-1"><MapPin size={12} /> Local Fresh</span>
                          <span className="w-1 h-1 rounded-full bg-slate-200" />
                          <span>Qty: {product.quantity}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(product._id)}
                        className="p-3 bg-red-50 text-red-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center bg-slate-50 p-1.5 rounded-2xl border border-slate-100 shadow-sm">
                        <button 
                          onClick={() => updateCartItem(product._id, Math.max(1, product.quantity - 1))}
                          className="w-10 h-10 flex items-center justify-center bg-white rounded-xl text-slate-500 hover:text-primary transition-all shadow-sm active:scale-95"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-12 text-center font-black text-slate-900 text-lg">{product.quantity}</span>
                        <button 
                          onClick={() => updateCartItem(product._id, product.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center bg-white rounded-xl text-slate-500 hover:text-primary transition-all shadow-sm active:scale-95"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Subtotal</p>
                        <p className="text-2xl font-black text-slate-900">${(product.offerPrice * product.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ x: -5 }}
            onClick={() => navigate("/products")}
            className="flex items-center gap-3 text-slate-400 font-bold mt-12 hover:text-primary transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <ArrowLeft size={18} />
            </div>
            Continue Shopping
          </motion.button>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-[420px]">
          <div className="sticky top-28 space-y-8">
            {/* Payment & Address Card */}
            <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/40 space-y-8">
              {/* Address Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                    <MapPin size={16} className="text-primary" />
                    Delivery Address
                  </div>
                  <button 
                    onClick={() => setShowAddressModal(true)}
                    className="text-primary text-xs font-black hover:underline underline-offset-4"
                  >
                    Change
                  </button>
                </div>
                
                <div className={`p-5 rounded-3xl border-2 transition-all cursor-pointer ${selectedAddress ? 'border-primary/20 bg-primary/5' : 'border-dashed border-slate-200 bg-slate-50'}`}>
                  {selectedAddress ? (
                    <div className="space-y-1">
                      <p className="font-bold text-slate-900">{selectedAddress.firstName} {selectedAddress.lastName}</p>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {selectedAddress.street}, {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 py-2 text-slate-400" onClick={() => navigate("/add-address")}>
                      <PlusCircle size={24} />
                      <p className="text-xs font-bold uppercase">Add Address</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Section */}
              <div className="space-y-4 pt-8 border-t border-slate-50">
                <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                  <CreditCard size={16} className="text-primary" />
                  Payment Method
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: "COD", label: "Cash on Delivery", icon: <Wallet size={18} /> },
                    { id: "Online", label: "Pay Online", icon: <CreditCard size={18} /> }
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setPaymentOption(option.id)}
                      className={`relative p-4 rounded-2xl flex flex-col items-center gap-3 transition-all border-2 ${
                        paymentOption === option.id 
                        ? "border-primary bg-primary text-white shadow-lg shadow-primary/20" 
                        : "border-slate-100 bg-slate-50 text-slate-500 hover:border-primary/30"
                      }`}
                    >
                      {option.icon}
                      <span className="text-[10px] font-black uppercase tracking-wider">{option.label}</span>
                      {paymentOption === option.id && (
                        <motion.div layoutId="payment-active" className="absolute -top-2 -right-2 w-6 h-6 bg-white text-primary rounded-full flex items-center justify-center shadow-lg">
                          <CheckCircle2 size={14} />
                        </motion.div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary Details */}
            <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl shadow-indigo-900/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
              
              <h2 className="text-2xl font-black mb-10 relative z-10 flex items-center gap-3">
                Order Summary
                <Sparkles size={20} className="text-primary animate-pulse" />
              </h2>
              
              <div className="space-y-6 relative z-10">
                <div className="space-y-4 text-slate-400 text-sm font-medium">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white font-black">${totalCartAmount().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span>Shipping Fee</span>
                      <Truck size={14} className="text-primary" />
                    </div>
                    <span className="text-green-400 font-black tracking-widest text-[10px] uppercase">Free Delivery</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (2%)</span>
                    <span className="text-white font-black">${((totalCartAmount() * 2) / 100).toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Grand Total</p>
                      <h3 className="text-4xl font-black text-primary">${(totalCartAmount() + (totalCartAmount() * 2) / 100).toFixed(2)}</h3>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-[10px] font-black text-green-400 uppercase tracking-widest">
                        <Clock size={12} />
                        Arriving in 25m
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isPlacingOrder}
                    onClick={placeOrder}
                    className={`w-full py-6 rounded-3xl font-black text-lg shadow-2xl transition-all flex items-center justify-center gap-3 ${
                      isPlacingOrder 
                      ? "bg-slate-700 cursor-wait" 
                      : "bg-primary text-white shadow-primary/40 hover:bg-primary/90"
                    }`}
                  >
                    {isPlacingOrder ? "Processing..." : (paymentOption === "COD" ? "Complete Order" : "Proceed to Payment")}
                    {!isPlacingOrder && <ChevronRight size={20} />}
                  </motion.button>
                  
                  <div className="mt-6 flex items-center justify-center gap-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                    <div className="flex items-center gap-1"><AlertCircle size={12} /> Secure Checkout</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Address Selection Modal */}
      <AnimatePresence>
        {showAddressModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4"
            onClick={() => setShowAddressModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl shadow-slate-900/20"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-10">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-black text-slate-900">Select <span className="text-primary">Address</span></h2>
                  <button 
                    onClick={() => navigate("/add-address")}
                    className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest hover:bg-primary/5 px-4 py-2 rounded-xl transition-colors"
                  >
                    <PlusCircle size={16} />
                    Add New
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {address.map((addr) => (
                    <button
                      key={addr._id}
                      onClick={() => {
                        setSelectedAddress(addr);
                        setShowAddressModal(false);
                      }}
                      className={`text-left p-6 rounded-[2rem] border-2 transition-all relative group ${
                        selectedAddress?._id === addr._id 
                        ? "border-primary bg-primary/5" 
                        : "border-slate-100 hover:border-primary/20 bg-slate-50"
                      }`}
                    >
                      {selectedAddress?._id === addr._id && (
                        <div className="absolute top-4 right-4 text-primary">
                          <CheckCircle2 size={20} />
                        </div>
                      )}
                      <p className="font-bold text-slate-900 mb-1">{addr.firstName} {addr.lastName}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{addr.street}, {addr.city}</p>
                      <p className="text-[10px] font-black text-slate-400 mt-4 uppercase tracking-widest">{addr.phone}</p>
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowAddressModal(false)}
                  className="w-full mt-10 py-4 bg-slate-900 text-white font-bold rounded-2xl"
                >
                  Confirm Selection
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cart;
