import React, { useContext, useEffect } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Navigation, 
  Hash,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck
} from "lucide-react";

const Address = () => {
  const [address, setAddress] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });
  
  const { axios, user, navigate } = useContext(AppContext);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const submitHanlder = async (e) => {
    try {
      e.preventDefault();
      const { data } = await axios.post("/api/address/add", { address });
      if (data.success) {
        toast.success("Address saved successfully!");
        navigate("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (!user) navigate("/cart");
  }, [user]);

  const inputFields = [
    { label: "First Name", name: "firstName", icon: <User size={18} />, half: true },
    { label: "Last Name", name: "lastName", icon: <User size={18} />, half: true },
    { label: "Email Address", name: "email", icon: <Mail size={18} />, type: "email" },
    { label: "Street Address", name: "street", icon: <MapPin size={18} /> },
    { label: "City", name: "city", icon: <Navigation size={18} />, half: true },
    { label: "State", name: "state", icon: <Globe size={18} />, half: true },
    { label: "Zip Code", name: "zipCode", icon: <Hash size={18} />, type: "number", half: true },
    { label: "Country", name: "country", icon: <Globe size={18} />, half: true },
    { label: "Phone Number", name: "phone", icon: <Phone size={18} />, type: "number" },
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate("/cart")}
        className="flex items-center gap-3 text-slate-400 font-bold mb-10 hover:text-primary transition-colors group"
      >
        <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all shadow-sm">
          <ArrowLeft size={18} />
        </div>
        Back to Cart
      </motion.button>

      <div className="flex flex-col lg:flex-row gap-20">
        {/* Form Section */}
        <div className="flex-[1.2]">
          <div className="mb-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-3"
            >
              <MapPin size={16} />
              <span>Delivery Details</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
              Where to <span className="text-primary text-gradient">Deliver?</span>
            </h1>
            <p className="text-slate-500 mt-3 max-w-lg leading-relaxed">
              Please provide your accurate delivery details to ensure your fresh groceries reach you on time.
            </p>
          </div>

          <form onSubmit={submitHanlder} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {inputFields.map((field, idx) => (
              <motion.div
                key={field.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`${field.half ? "col-span-1" : "col-span-1 md:col-span-2"}`}
              >
                <div className="group relative">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                    {field.icon}
                  </div>
                  <input
                    type={field.type || "text"}
                    name={field.name}
                    value={address[field.name]}
                    onChange={handleChange}
                    placeholder={field.label}
                    className="w-full pl-14 pr-6 py-5 bg-white border border-slate-100 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-700 font-medium placeholder:text-slate-300 shadow-sm group-hover:shadow-md"
                    required
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-focus-within:opacity-100 transition-opacity">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="col-span-1 md:col-span-2 pt-6"
            >
              <button
                type="submit"
                className="w-full py-6 bg-slate-900 text-white font-black text-lg rounded-[2rem] shadow-2xl shadow-indigo-900/20 hover:bg-primary transition-all flex items-center justify-center gap-3 group"
              >
                Save & Continue to Checkout
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center justify-center gap-6 mt-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-green-500" /> Secure Encryption</div>
                <div className="flex items-center gap-1.5"><Sparkles size={14} className="text-primary" /> 25m Avg. Delivery</div>
              </div>
            </motion.div>
          </form>
        </div>

        {/* Info Sidebar Section */}
        <div className="flex-1 lg:block hidden">
          <div className="sticky top-28 space-y-8">
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/50 text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700" />
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 mb-10"
              >
                <img
                  src={assets.add_address_iamge}
                  alt="Address Illustration"
                  className="w-full max-w-[280px] mx-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                />
              </motion.div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Express Delivery</h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  We guarantee that your fresh groceries will be delivered to your doorstep within 25-30 minutes of placing your order.
                </p>
                
                <div className="mt-10 grid grid-cols-2 gap-4 text-left">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary mb-3 shadow-sm">
                      <Navigation size={16} />
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Tracking</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-primary mb-3 shadow-sm">
                      <ShieldCheck size={16} />
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Safe Contact</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Promo Card */}
            <div className="bg-primary rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative z-10 flex items-center gap-6">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white backdrop-blur-md">
                  <Sparkles size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-black">First Delivery?</h4>
                  <p className="text-white/80 text-xs font-bold mt-1">Use code FRESH20 for 20% off</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Address;
