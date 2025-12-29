import { motion } from "framer-motion";
import { Users, Globe, Building2, Briefcase } from "lucide-react";

export function SolutionsSection() {
  const solutions = [
    {
      title: "Enterprise Corporations",
      icon: Building2,
      desc: "Streamline complex global close processes across multiple ERPs and hundreds of entities.",
      points: ["Consolidated Reporting", "Intercompany Reconciliation", "High-Volume Automation"]
    },
    {
      title: "Growing SMBs",
      icon: Globe,
      desc: "Powerful automation that grows with your business, moving you away from manual spreadsheets.",
      points: ["Simple Data Ingestion", "Automated Bank Recs", "Real-Time Cash Visibility"]
    },
    {
      title: "Accounting Firms",
      icon: Briefcase,
      desc: "Multi-client management platform designed to increase firm efficiency and service quality.",
      points: ["White-Label Reporting", "Bulk Data Processing", "Client Collaboration Hub"]
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Tailored Solutions</h2>
          <h3 className="text-3xl lg:text-4xl font-heading font-black text-slate-900 mb-6">Built for Every Scale</h3>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <s.icon className="w-10 h-10 text-blue-600 mb-6" />
              <h4 className="text-xl font-bold text-slate-900 mb-4">{s.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{s.desc}</p>
              <ul className="space-y-3">
                {s.points.map((p, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
