import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqsData = [
  {
    question: "How fast is your delivery service?",
    answer: "We offer an express delivery service that guarantees your groceries arrive within 30-45 minutes for local orders. Standard delivery options are also available with scheduled time slots."
  },
  {
    question: "Are your vegetables and fruits genuinely organic?",
    answer: "Yes! 100% of our produce labeled as 'organic' is sourced directly from certified organic farms. We ensure strict quality checks before any item reaches our marketplace."
  },
  {
    question: "What happens if an item I ordered is out of stock?",
    answer: "If an item goes out of stock after you place an order, our shoppers will contact you with a suitable replacement. If you decline the replacement, you will be instantly refunded for that item."
  },
  {
    question: "How do I return a damaged or spoiled product?",
    answer: "We have a 'No Questions Asked' return policy for damaged or spoiled fresh goods. Just raise an issue from your 'My Orders' page within 24 hours of delivery, and we will issue a full refund."
  },
  {
    question: "Do you deliver to my area?",
    answer: "We currently deliver to all major metropolitan zones and select suburbs. You can enter your zip code on the checkout page to confirm delivery availability for your specific location."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major Credit/Debit cards (Visa, MasterCard, Amex), PayPal, Apple Pay, Google Pay, and our proprietary GroceryApp Wallet for faster checkouts."
  },
  {
    question: "Is there a minimum order value for delivery?",
    answer: "Yes, our minimum order value for standard delivery is $15. However, if you are a Premium Member, the minimum order requirement is waived completely."
  },
  {
    question: "How do I become a Premium Member?",
    answer: "You can upgrade to Premium from your Account Dashboard. Premium members enjoy zero delivery fees, exclusive early access to sales, and dedicated 24/7 customer support."
  },
  {
    question: "Can I schedule a delivery for later in the week?",
    answer: "Absolutely. During checkout, you can select 'Schedule Delivery' and choose a date and 2-hour time slot up to 7 days in advance."
  },
  {
    question: "Are the prices on the app the same as in physical stores?",
    answer: "Yes, we guarantee price matching with major local supermarkets. In fact, you'll often find better deals here due to our exclusive online 'Offers & Deals'."
  },
  {
    question: "How do you keep frozen items cold during delivery?",
    answer: "Our delivery fleet is equipped with state-of-the-art insulated bags and dry ice compartments, ensuring your ice cream and frozen goods arrive perfectly chilled."
  },
  {
    question: "Can I modify my order after placing it?",
    answer: "You can modify or cancel your order within 5 minutes of placing it. Once the order status changes to 'Processing', modifications are no longer possible as our shoppers have begun picking your items."
  }
];

const FAQList = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="text-left mt-12 w-full max-w-3xl mx-auto space-y-4">
      {faqsData.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
              isOpen ? "bg-white border-primary/20 shadow-lg shadow-primary/5" : "bg-slate-50 border-slate-100 hover:border-slate-200"
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <span className={`font-bold text-sm md:text-base ${isOpen ? "text-primary" : "text-slate-800"}`}>
                {faq.question}
              </span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                isOpen ? "bg-primary text-white" : "bg-slate-200 text-slate-500"
              }`}>
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </div>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-slate-500 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};

export default FAQList;
