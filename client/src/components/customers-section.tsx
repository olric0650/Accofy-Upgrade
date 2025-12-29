import { motion } from "framer-motion";
import { Star, MessageSquare } from "lucide-react";

export function CustomersSection() {
  return (
    <section id="customers" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Our Customers</h2>
        <h3 className="text-3xl lg:text-5xl font-heading font-black mb-16">Trusted by World-Class Finance Teams</h3>
        <div className="grid lg:grid-cols-2 gap-8 text-left">
          <div className="p-10 rounded-3xl bg-white/5 border border-white/10 relative">
             <Star className="text-blue-400 w-8 h-8 mb-6 fill-blue-400" />
             <p className="text-xl italic text-slate-300 mb-8 leading-relaxed">
               "Accofy transformed our month-end close. What used to take our entire team a week of long nights now happens in the background while we focus on strategy."
             </p>
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800" />
                <div>
                   <div className="font-bold">Sarah Chen</div>
                   <div className="text-sm text-slate-500">CFO, TechGlobal Inc.</div>
                </div>
             </div>
          </div>
          <div className="p-10 rounded-3xl bg-white/5 border border-white/10 relative">
             <MessageSquare className="text-blue-400 w-8 h-8 mb-6 fill-blue-400" />
             <p className="text-xl italic text-slate-300 mb-8 leading-relaxed">
               "The AI matching accuracy is incredible. It handles our complex intercompany transactions with zero manual intervention. Absolute game changer."
             </p>
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800" />
                <div>
                   <div className="font-bold">Marcus Thorne</div>
                   <div className="text-sm text-slate-500">Controller, RetailCorp</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
