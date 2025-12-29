import { motion } from "framer-motion";
import { 
  LineChart, 
  Wallet, 
  ShieldCheck, 
  Zap, 
  Globe2, 
  PieChart 
} from "lucide-react";
import featureImage from "@assets/generated_images/clean_ui_visualization_of_an_analytics_dashboard_card..png";

const features = [
  {
    icon: LineChart,
    title: "Real-time Analytics",
    description: "Monitor your cash flow and financial health with interactive, real-time dashboards."
  },
  {
    icon: Wallet,
    title: "Smart Budgeting",
    description: "Set budgets, track spending, and get alerts before you overspend."
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    description: "Your data is encrypted with 256-bit AES ensuring enterprise-level protection."
  },
  {
    icon: Zap,
    title: "Automated Bookkeeping",
    description: "AI automatically categorizes transactions, saving you hours of manual work."
  },
  {
    icon: Globe2,
    title: "Multi-Currency Support",
    description: "Manage international business with ease. Auto-converted exchange rates."
  },
  {
    icon: PieChart,
    title: "Tax Preparation",
    description: "Generate tax-ready reports instantly. Be prepared for tax season, effortlessly."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            Everything you need to <br/>
            <span className="text-primary">master your finances</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Powerful tools designed for modern businesses. Simple enough for startups, robust enough for enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Feature Spotlight */}
        <div className="mt-24 bg-primary rounded-3xl p-8 lg:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="text-white">
              <h3 className="text-3xl lg:text-4xl font-bold mb-6">
                Automate your entire workflow
              </h3>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Connect your bank accounts, CRMs, and payment processors. Let Accofy handle the heavy lifting of synchronization and reconciliation.
              </p>
              <ul className="space-y-4">
                {[
                  "One-click bank integration",
                  "Automated receipt scanning", 
                  "Customizable approval workflows"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-400/30 flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
               <img 
                 src={featureImage} 
                 alt="Analytics Dashboard" 
                 className="rounded-xl shadow-2xl border-4 border-white/20 transform lg:rotate-3 hover:rotate-0 transition-transform duration-500"
               />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
