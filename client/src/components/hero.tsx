import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, BarChart2, Zap, Shield, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/modern_clean_financial_dashboard_hero_banner..png";

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-6 border border-blue-100 uppercase tracking-wider">
              AI-Powered Account Reconciliation
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-heading font-extrabold text-slate-900 leading-tight mb-6">
              Automate Your <br />
              <span className="text-blue-600">Financial Close</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
              Achieve 100% automated account reconciliation. Eliminate manual errors, reduce audit risk, and close your books 40% faster with Accofy's AI-driven platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/demo">
                <Button size="lg" className="rounded-md px-8 h-14 text-lg font-bold bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-200">
                  Request a Demo
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-md px-8 h-14 text-lg font-bold border-2 border-slate-200 hover:bg-slate-100">
                Explore Platform
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                <span>Zero-Touch Matching</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                <span>Real-Time Audit Readiness</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-200">
              <img src={heroImage} alt="Dashboard Preview" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-2xl border border-slate-100 hidden md:block animate-bounce-subtle">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                  <RefreshCw className="w-6 h-6 animate-spin-slow" />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900">40%</div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Faster Close</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
