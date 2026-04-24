import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, ArrowLeft, MessageCircleQuestion } from "lucide-react";
import FAQList from "../components/FAQList";

const InfoPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Format the slug into a readable title (e.g., "return-refund-policy" -> "Return Refund Policy")
  const formatTitle = (str) => {
    return str
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const title = formatTitle(slug || "Information");
  const isFaq = slug === "faqs";

  return (
    <div className={`py-16 mx-auto px-6 ${isFaq ? "max-w-5xl" : "max-w-4xl"}`}>
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft size={16} />
        Go Back
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-white rounded-[3rem] p-8 md:p-16 border border-slate-100 shadow-xl shadow-slate-200/50 ${isFaq ? "" : "text-center"}`}
      >
        <div className={`w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8 text-primary ${isFaq ? "" : "mx-auto"}`}>
          {isFaq ? <MessageCircleQuestion size={40} /> : <FileText size={40} />}
        </div>
        
        <h1 className={`text-4xl md:text-5xl font-black text-slate-900 mb-6 ${isFaq ? "" : "text-center"}`}>
          {isFaq ? "Frequently Asked Questions" : title}
        </h1>
        
        {isFaq ? (
          <>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
              Find answers to the most common questions about our delivery services, organic sourcing, memberships, and more.
            </p>
            <FAQList />
          </>
        ) : (
          <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed text-center">
            This is a placeholder page for the <strong className="text-slate-800">{title}</strong> section. 
            The content for this specific page will be added in a future update by the store administrators.
          </p>
        )}

        <div className="mt-12 pt-12 border-t border-slate-100 flex flex-col items-center">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Need immediate help?</p>
          <a href="mailto:hello@groceryapp.com" className="text-primary font-bold hover:underline">
            hello@groceryapp.com
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default InfoPage;
