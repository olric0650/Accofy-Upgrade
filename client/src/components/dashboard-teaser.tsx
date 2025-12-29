import { motion } from "framer-motion";
import { 
  BarChart2, 
  CheckCircle2, 
  ArrowUpRight, 
  Search, 
  RefreshCw,
  FileText,
  ShieldCheck
} from "lucide-react";

export function DashboardTeaser() {
  const transactions = [
    { name: "Bank Statement #102", status: "Matched", confidence: "100%", icon: FileText, color: "text-blue-500" },
    { name: "ERP Ledger Entry", status: "Matching", confidence: "98%", icon: RefreshCw, color: "text-amber-500", animate: true },
    { name: "Invoiced Payment", status: "Matched", confidence: "100%", icon: CheckCircle2, color: "text-emerald-500" },
  ];

  return (
    <div className="relative bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 p-4 lg:p-8 overflow-hidden">
      {/* Dashboard Header Mockup */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <BarChart2 className="w-5 h-5 text-white" />
          </div>
          <div className="h-4 w-32 bg-slate-800 rounded" />
        </div>
        <div className="flex gap-2">
          <div className="h-8 w-8 rounded-full bg-slate-800" />
          <div className="h-8 w-8 rounded-full bg-slate-800" />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Active Matching Feed */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Real-Time Reconciliation</h5>
          {transactions.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl flex items-center justify-between group hover:border-blue-500/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-slate-900 ${t.color}`}>
                  <t.icon className={`w-5 h-5 ${t.animate ? 'animate-spin-slow' : ''}`} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-200">{t.name}</div>
                  <div className="text-[10px] text-slate-500">Processing AI Algorithm v4.2</div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-xs font-bold ${t.color}`}>{t.status}</div>
                <div className="text-[10px] text-slate-400">{t.confidence} match</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Analytics Visualization */}
        <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-6 relative">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Total Accuracy</div>
              <div className="text-3xl font-black text-white">99.98%</div>
            </div>
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold">
              <ArrowUpRight className="w-4 h-4" /> +2.4%
            </div>
          </div>
          
          {/* Mock Chart Bars */}
          <div className="flex items-end justify-between gap-2 h-32 mb-6">
            {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className={`w-full rounded-t ${i === 6 ? 'bg-blue-500' : 'bg-slate-800'}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <div className="text-[10px] text-blue-200 leading-tight">
              Audit-ready reconciliation confirmed for Oct 2025 close period.
            </div>
          </div>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/20 blur-[100px] pointer-events-none" />
    </div>
  );
}
