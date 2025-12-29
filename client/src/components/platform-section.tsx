import { motion } from "framer-motion";
import { 
  Zap, 
  BarChart2, 
  ShieldCheck, 
  Search, 
  Globe, 
  Shield, 
  Cpu, 
  FileCheck 
} from "lucide-react";

export function PlatformSection() {
  return (
    <section id="platform" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">The Platform</h2>
            <h3 className="text-3xl lg:text-5xl font-heading font-black text-slate-900 mb-8">
              A Financial Engine Built for Speed and Accuracy
            </h3>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Proprietary AI Matching</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">Our neural networks handle 1:M and M:M matching scenarios that traditional rule-based systems simply can't process.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Global Entity Management</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">Centralize reconciliation across hundreds of legal entities, currencies, and accounting standards in one workspace.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">Audit-Ready Documentation</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">Automatic generation of reconciliation reports with full version history and digital signatures.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl overflow-hidden relative border border-slate-800">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full" />
               <div className="space-y-6 relative z-10">
                 <div className="h-40 bg-slate-800/50 rounded-xl border border-white/5 p-4">
                    <div className="flex justify-between items-center mb-4">
                      <div className="h-3 w-20 bg-slate-700 rounded" />
                      <div className="h-3 w-12 bg-blue-500 rounded" />
                    </div>
                    <div className="space-y-2">
                       <div className="h-2 w-full bg-slate-700/50 rounded" />
                       <div className="h-2 w-full bg-slate-700/50 rounded" />
                       <div className="h-2 w-3/4 bg-slate-700/50 rounded" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-blue-600/10 rounded-xl border border-blue-500/20 p-4">
                       <div className="text-[10px] font-bold text-blue-400 uppercase mb-1">Processing</div>
                       <div className="text-xl font-black text-white">4.2M/sec</div>
                    </div>
                    <div className="h-24 bg-emerald-600/10 rounded-xl border border-emerald-500/20 p-4">
                       <div className="text-[10px] font-bold text-emerald-400 uppercase mb-1">Accuracy</div>
                       <div className="text-xl font-black text-white">99.99%</div>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
