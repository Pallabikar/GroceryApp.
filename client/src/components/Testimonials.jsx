import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Regular Customer",
    image: "https://i.pravatar.cc/150?img=1",
    content: "Absolutely the best grocery experience I've ever had. The organic vegetables are incredibly fresh, and the delivery is always perfectly on time. I've completely stopped going to physical stores!",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Premium Member",
    image: "https://i.pravatar.cc/150?img=11",
    content: "The artisanal breads and premium dairy selection here is unmatched. Plus, the glassmorphic design of the app makes shopping feel like a luxury experience. Highly recommend the Swiggy One equivalent membership!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Food Blogger",
    image: "https://i.pravatar.cc/150?img=5",
    content: "I'm extremely particular about my ingredients for cooking. GroceryApp consistently delivers high-quality, farm-picked produce that elevates all my recipes. Their customer service is also top-tier.",
    rating: 5,
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-16 lg:px-24 xl:px-32 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-4"
          >
            <Star size={16} className="fill-primary" />
            <span>Client Testimonials</span>
            <Star size={16} className="fill-primary" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6"
          >
            Loved by <span className="text-primary italic">Thousands</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed"
          >
            Don't just take our word for it. Read what our artisanal community has to say about our fresh produce and rapid delivery.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 relative group"
            >
              <div className="absolute top-8 right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
                <Quote size={60} />
              </div>
              
              <div className="flex items-center gap-1 mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-600 leading-relaxed mb-10 relative z-10 font-medium">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-slate-50"
                />
                <div>
                  <h4 className="font-black text-slate-900">{testimonial.name}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary mt-1">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
