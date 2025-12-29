import { motion } from "framer-motion";
import { FileUp, Cpu, Repeat, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const automationFeatures = [
  {
    title: "Zero-Touch File Uploads",
    desc: "Stop manually downloading and uploading CSVs. Accofy automatically fetches bank statements from your SFTP or API endpoints.",
    icon: FileUp,
    benefits: ["Auto-fetch daily statements", "Multi-format support (CSV, PDF, XML)", "Secure encrypted tunnels"]
  },
  {
    title: "AI-Powered Matching Engine",
    desc: "Our neural network learns your accounting patterns. It matches invoices to bank lines even when descriptions don't perfectly align.",
    icon: Cpu,
    benefits: ["99.98% match accuracy", "Self-learning logic", "Handles partial payments"]
  },
  {
    title: "Recurring Workflows",
    desc: "Set it and forget it. Schedule your month-end close automation to run at 2 AM so your reports are ready when you wake up.",
    icon: Repeat,
    benefits: ["Scheduled reconciliations", "Auto-notification on exceptions", "Integrated audit logs"]
  }
];

export function AutomationSection() {
  return (
    <section id="platform" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" /> Next-Gen Automation
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
            Stop Reconciling. <br />
            <span className="text-blue-600">Start Automating.</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Manual data entry is a relic of the past. Accofy handles the heavy lifting, 
            allowing your finance team to focus on strategic growth instead of spreadsheet hunting.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {automationFeatures.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm mb-8 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {feature.desc}
              </p>
              <ul className="space-y-3 mb-8">
                {feature.benefits.map((benefit, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-10 rounded-[2.5rem] bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold mb-2">Ready to save 40+ hours a month?</h3>
            <p className="text-slate-400">Join 500+ corporate offices that have automated their financial operations with Accofy.</p>
          </div>
          <Link href="/contact">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl font-bold text-lg h-auto group">
              See it in Action
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
