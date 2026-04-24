import { assets, categories } from "../../assets/assets";
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Upload, 
  Plus, 
  Tag, 
  FileText, 
  Layers, 
  DollarSign, 
  ChevronRight,
  Image as ImageIcon,
  Sparkles,
  Info,
  X,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

const AddProduct = () => {
  const { axios } = useContext(AppContext);
  const [files, setFiles] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      if (files.filter(f => f).length === 0) return toast.error("Please upload at least one image");
      
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("price", price);
      formData.append("offerPrice", offerPrice);

      for (let i = 0; i < files.length; i++) {
        if (files[i]) formData.append("image", files[i]);
      }

      const { data } = await axios.post("/api/product/add-product", formData);
      if (data.success) {
        toast.success("Product launched successfully!");
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
        setOfferPrice("");
        setFiles([]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateDiscount = () => {
    if (!price || !offerPrice) return 0;
    const p = parseFloat(price);
    const o = parseFloat(offerPrice);
    if (p <= o) return 0;
    return Math.round(((p - o) / p) * 100);
  };

  return (
    <div className="max-w-[1200px] animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-3"
          >
            <Sparkles size={16} />
            <span>Catalog Studio</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
            Launch <span className="text-primary text-gradient">New Product</span>
          </h2>
          <p className="text-slate-500 mt-2 max-w-lg">
            Create a high-impact listing by providing detailed information and clear visuals for your customers.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 items-start">
        {/* Left Column: Image Gallery Studio */}
        <div className="space-y-8 sticky top-32">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <ImageIcon size={20} />
                </div>
                <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Media Gallery</h3>
              </div>
              <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-1 rounded-md uppercase tracking-tighter">
                {files.filter(f => f).length}/4 Slots
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {Array(4).fill("").map((_, index) => (
                <label 
                  key={index} 
                  htmlFor={`image${index}`}
                  className="aspect-square relative group cursor-pointer"
                >
                  <input
                    onChange={(e) => {
                      const updatedFiles = [...files];
                      updatedFiles[index] = e.target.files[0];
                      setFiles(updatedFiles);
                    }}
                    accept="image/*"
                    type="file"
                    id={`image${index}`}
                    hidden
                  />
                  <div className={`
                    w-full h-full rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center transition-all duration-500 overflow-hidden relative
                    ${files[index] ? "border-primary bg-primary/5 shadow-inner" : "border-slate-100 bg-slate-50/50 hover:border-primary hover:bg-white hover:shadow-xl hover:shadow-primary/5"}
                  `}>
                    {files[index] ? (
                      <>
                        <img
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          src={URL.createObjectURL(files[index])}
                          alt="preview"
                        />
                        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                          <RotateCcw className="text-white" size={24} />
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-slate-300 group-hover:text-primary transition-all group-hover:scale-110">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                          <Plus size={20} />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-widest">Add Slot</span>
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
              <Info size={16} className="text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-500 leading-relaxed font-medium uppercase tracking-tighter">
                Upload clear images with white backgrounds for maximum visibility and better ranking in search results.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Information Architecture */}
        <div className="space-y-8">
          <div className="bg-white p-10 md:p-14 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 space-y-10">
            {/* Basic Info Group */}
            <div className="space-y-8">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-50">
                <FileText size={20} className="text-primary" />
                <h3 className="font-black text-slate-900 uppercase tracking-[0.2em] text-xs">Product Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Name</label>
                  <div className="relative group">
                    <Tag className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Premium Fuji Apples"
                      className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-700 font-bold placeholder:text-slate-300"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Market Category</label>
                  <div className="relative group">
                    <Layers className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-700 font-bold appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Select Domain</option>
                      {categories.map((cat, index) => (
                        <option value={cat.path} key={index}>{cat.text}</option>
                      ))}
                    </select>
                    <ChevronRight size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 rotate-90 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Catalog Description</label>
                <div className="relative group">
                  <FileText className="absolute left-5 top-6 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                  <textarea
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter key benefits, organic sourcing details, and weight specifications..."
                    className="w-full pl-14 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-[2.5rem] outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-700 font-medium placeholder:text-slate-300 resize-none leading-relaxed"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Pricing Intelligence Group */}
            <div className="space-y-8 pt-6">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-50">
                <DollarSign size={20} className="text-primary" />
                <h3 className="font-black text-slate-900 uppercase tracking-[0.2em] text-xs">Pricing Intelligence</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Market Price (MRP)</label>
                  <div className="relative group">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary font-black">$</span>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-12 pr-6 py-5 bg-slate-50/50 border border-slate-100 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-slate-700 font-black"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3 relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Listing Price (Sale)</label>
                  <div className="relative group">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-primary font-black">$</span>
                    <input
                      type="number"
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-12 pr-6 py-5 bg-primary/5 border border-primary/20 rounded-[2rem] outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-primary font-black"
                      required
                    />
                  </div>
                  {calculateDiscount() > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute -top-1 -right-2 bg-green-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-lg"
                    >
                      {calculateDiscount()}% DISCOUNT
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className={`w-full py-6 rounded-[2.5rem] font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-3 ${
                isSubmitting 
                ? "bg-slate-700 cursor-wait text-white" 
                : "bg-slate-900 text-white shadow-indigo-900/20 hover:bg-primary"
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Processing Listing...
                </div>
              ) : (
                <>
                  <CheckCircle2 size={24} className="text-primary" />
                  Launch to Marketplace
                  <ChevronRight size={24} className="ml-auto opacity-50" />
                </>
              )}
            </motion.button>
            
            <div className="flex items-center justify-center gap-8 pt-4">
              <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <CheckCircle2 size={12} className="text-green-500" /> Auto-Sync Inventory
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <AlertCircle size={12} className="text-primary" /> Review Required
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
