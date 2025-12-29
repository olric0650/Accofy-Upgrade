import { motion } from "framer-motion";
import { 
  FileSearch, 
  Cpu, 
  CheckCircle, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Clock
} from "lucide-react";

const steps = [
  {
    icon: FileSearch,
    title: "1. Connect Your Data",
    description: "Simply connect your bank accounts or upload your spreadsheets. It's as easy as connecting your social media.",
    color: "bg-blue-500"
  },
  {
    icon: Cpu,
    title: "2. Our AI Does the Math",
    description: "Instead of you checking line by line, our smart assistant automatically matches everything in seconds.",
    color: "bg-indigo-500"
  },
  {
    icon: CheckCircle,
    title: "3. You Get the Green Light",
    description: "We show you exactly where your money is and confirm everything balances out perfectly.",
    color: "bg-emerald-500"
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Simple & Clear</h2>
          <h3 className="text-3xl lg:text-4xl font-heading font-black text-slate-900 mb-6">
            Financial management, <br/> made for everyone.
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            You don't need to be an accountant to use Accofy. We've simplified the complex world of finance into three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/4 left-1/4 right-1/4 h-0.5 border-t-2 border-dashed border-slate-200 -z-10" />
          
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center text-center"
            >
              <div className={`w-20 h-20 ${step.color} rounded-3xl flex items-center justify-center text-white shadow-2xl mb-8 transform -rotate-3 hover:rotate-0 transition-transform duration-300`}>
                <step.icon className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h4>
              <p className="text-slate-600 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* The "Why it matters" block */}
        <div className="mt-24 bg-white rounded-[2rem] p-8 lg:p-12 shadow-xl border border-slate-100">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-2xl font-bold text-slate-900 mb-6">Why this matters for your business:</h4>
              <div className="space-y-6">
                {[
                  { icon: Clock, title: "Save 10+ hours a week", desc: "Spend less time on spreadsheets and more time on growing your business." },
                  { icon: ShieldCheck, title: "No more mistakes", desc: "Humans make errors; our AI doesn't. Rest easy knowing your numbers are 100% correct." },
                  { icon: Zap, title: "Know your balance instantly", desc: "No more waiting until the end of the month to see how much you've made." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900">{item.title}</h5>
                      <p className="text-sm text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full" />
               <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                 Live Result
               </h5>
               <div className="space-y-4">
                 <div className="h-4 bg-white/10 rounded-full w-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "95%" }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-blue-500" 
                    />
                 </div>
                 <p className="text-sm text-slate-400">"Our AI just matched 4,200 transactions in 3 seconds. That would have taken a person 3 days."</p>
                 <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                    <div className="text-2xl font-black">Success!</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-green-400">0 Errors Found</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
