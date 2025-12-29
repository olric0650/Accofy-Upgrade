import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { DashboardTeaser } from "./dashboard-teaser";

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
              <Link href="/contact">
                <Button size="lg" className="rounded-md px-8 h-14 text-lg font-bold bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-200 cursor-pointer">
                  Request a Demo
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-md px-8 h-14 text-lg font-bold border-2 border-slate-200 hover:bg-slate-100 cursor-pointer">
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
            <DashboardTeaser />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
