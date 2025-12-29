import { motion } from "framer-motion";
import { 
  Zap, 
  BarChart2, 
  ShieldCheck, 
  Search, 
  Layers, 
  RefreshCw,
  FileText,
  Clock
} from "lucide-react";

const capabilities = [
  {
    icon: Zap,
    title: "AI-Driven Transaction Matching",
    description: "Automate high-volume transaction matching with 1:1, 1:M, and M:M logic across bank statements, GL, and sub-ledgers."
  },
  {
    icon: BarChart2,
    title: "Real-Time Balance Sheet Visibility",
    description: "Get a centralized view of your reconciliation status across all global entities and accounts."
  },
  {
    icon: ShieldCheck,
    title: "Continuous Audit Readiness",
    description: "Maintain a complete audit trail with all supporting documents, comments, and approvals attached to each reconciliation."
  },
  {
    icon: Search,
    title: "Variance Investigation",
    description: "Automatically identify and flag anomalies or discrepancies for immediate investigation by your team."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Core Capabilities</h2>
          <h3 className="text-3xl lg:text-5xl font-heading font-black text-slate-900 mb-6">
            Eliminate Manual Reconciliations Forever
          </h3>
          <p className="text-xl text-slate-600">
            Accofy's platform is designed for complex enterprise environments, providing end-to-end automation for the entire financial close process.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:border-blue-100 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-200">
                <cap.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{cap.title}</h4>
              <p className="text-slate-600 leading-relaxed text-sm">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-32 grid lg:grid-cols-2 gap-16 items-center bg-slate-900 rounded-[2.5rem] p-8 lg:p-20 text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px]" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl lg:text-4xl font-bold mb-8">Why Enterprise Finance Teams Trust Accofy</h3>
            <div className="space-y-8">
              {[
                { icon: Clock, title: "Reduce Close Cycle Time", desc: "Shorten your financial close by up to 5 days with automated workflows." },
                { icon: FileText, title: "Standardized Templates", desc: "Enforce consistent reconciliation standards across all global teams." },
                { icon: Layers, title: "ERP Agnostic", desc: "Seamlessly integrates with SAP, Oracle, NetSuite, and Microsoft Dynamics." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/30">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-xl font-bold mb-2">{item.title}</h5>
                    <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative z-10 lg:pl-10">
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
              <div className="text-center mb-8">
                <div className="text-5xl font-black text-blue-400 mb-2">90%</div>
                <div className="text-sm font-bold uppercase tracking-widest text-slate-300">Auto-Matching Rate</div>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Data Ingestion", progress: "100%" },
                  { label: "AI Matching", progress: "92%" },
                  { label: "Auto-Reconciliation", progress: "88%" }
                ].map((bar, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm font-bold mb-2">
                      <span>{bar.label}</span>
                      <span>{bar.progress}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: bar.progress }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
