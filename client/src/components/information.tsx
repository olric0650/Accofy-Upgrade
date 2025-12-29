import { motion } from "framer-motion";
import { 
  Users, 
  Target, 
  Briefcase, 
  TrendingUp, 
  ShieldCheck, 
  Clock,
  Layers,
  ArrowRight
} from "lucide-react";
import collaborationImg from "@assets/generated_images/financial_analyst_team_collaboration_concept..png";
import mobileAppImg from "@assets/generated_images/mobile_banking_app_visualization..png";

const services = [
  {
    icon: Target,
    title: "Strategic Financial Planning",
    description: "We help you define clear financial objectives and create a detailed roadmap to achieve them, ensuring long-term stability."
  },
  {
    icon: Briefcase,
    title: "Corporate Bookkeeping",
    description: "Our automated systems handle every transaction with precision, giving you clean books and peace of mind."
  },
  {
    icon: TrendingUp,
    title: "Performance Analytics",
    description: "Deep-dive into your business data with our advanced reporting tools that highlight growth opportunities."
  }
];

const values = [
  { title: "Integrity", desc: "Honesty and transparency in every transaction." },
  { title: "Precision", desc: "Meticulous attention to detail in your data." },
  { title: "Innovation", desc: "Using AI to stay ahead of market trends." },
  { title: "Partnership", desc: "Your success is our primary mission." }
];

export function InformationSection() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Who We Are */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
              <img 
                src={collaborationImg} 
                alt="Our Team" 
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 rounded-2xl shadow-xl text-white hidden md:block">
              <div className="text-3xl font-bold mb-1">10+</div>
              <div className="text-xs uppercase tracking-wider font-semibold opacity-80">Years of Excellence</div>
            </div>
          </motion.div>
          
          <div>
            <div className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Who We Are</div>
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Driving financial <span className="text-primary">transformation</span> for the digital age.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              At Accofy, we bridge the gap between traditional accounting and modern technology. Our team of experts combines decades of financial experience with cutting-edge AI to provide a management platform that doesn't just record the past, but predicts your future.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {values.map((v, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{v.title}</h4>
                    <p className="text-xs text-slate-500">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Solutions */}
        <div className="bg-slate-50 dark:bg-slate-900 rounded-[3rem] p-8 lg:p-20 mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">
              Complete solutions for every <br/> financial challenge
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-slate-950 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm"
              >
                <s.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{s.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* The Experience */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-slate-900 dark:text-white mb-6">
              Manage your wealth from anywhere in the world.
            </h2>
            <div className="space-y-6">
              {[
                { icon: Clock, title: "24/7 Monitoring", desc: "Never miss a beat with real-time alerts and constant oversight." },
                { icon: ShieldCheck, title: "Global Compliance", desc: "Stay compliant with international tax laws and financial regulations." },
                { icon: Layers, title: "Unified Dashboard", desc: "One place for all your accounts, investments, and expenses." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <img 
              src={mobileAppImg} 
              alt="Mobile Experience" 
              className="w-full max-w-md mx-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
