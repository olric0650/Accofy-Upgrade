import { motion } from "framer-motion";
import { BookOpen, FileText, LifeBuoy, MessageSquare, ArrowRight } from "lucide-react";

export function ResourcesSection() {
  const resources = [
    { title: "Product Documentation", type: "Guides", icon: FileText },
    { title: "API Reference", type: "Developers", icon: BookOpen },
    { title: "Financial Close Masterclass", type: "Webinar", icon: LifeBuoy },
    { title: "Q3 Reconciliation Report", type: "Whitepaper", icon: MessageSquare }
  ];

  return (
    <section id="resources" className="py-24 bg-white border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Knowledge Hub</h2>
            <h3 className="text-3xl lg:text-4xl font-heading font-black text-slate-900 mb-6">Expertise to help you lead.</h3>
            <p className="text-lg text-slate-600">Access our full library of technical documentation, industry insights, and educational content.</p>
          </div>
          <button className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all">
            View All Resources <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((r, i) => (
            <motion.div
              key={i}
              className="group cursor-pointer p-6 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all"
            >
              <r.icon className="w-6 h-6 text-slate-400 group-hover:text-blue-600 mb-4 transition-colors" />
              <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">{r.type}</div>
              <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{r.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
