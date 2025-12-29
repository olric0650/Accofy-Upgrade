import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Shield, Users, Heart, MapPin, BarChart3, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">
                Built by Accountants, <br />
                <span className="text-blue-600">For the Community.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                We're on a mission to automate the tedious parts of finance, so you can focus on what actually matters.
              </p>
            </motion.div>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-bold uppercase tracking-wider">
                <Heart className="w-4 h-4" /> Our Story
              </div>
              <h2 className="text-3xl font-bold text-slate-900">From Brooklyn with Love</h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
                <p>
                  We are accountants and data analysts that have worked with numerous corporate offices and have spent majority of our lives handling multiple bank transactions.
                </p>
                <p>
                  Grew up in <span className="font-bold text-slate-900">Brooklyn</span> and wanted to create this website to give this something back to the finance community. We know how much time consuming this work and how much money companies spent on manual reconciliation.
                </p>
                <p>
                  Accofy was born out of the frustration of seeing brilliant minds stuck in spreadsheets for 40 hours a week. We knew there had to be a better way to handle the massive volume of data that modern businesses face today.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-slate-200 overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
                  alt="Corporate Office"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-600 rounded-3xl -z-0 opacity-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-blue-600/20 rounded-3xl -z-0" />
            </motion.div>
          </div>

          {/* Why We Do It */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Time is Money",
                desc: "We saw companies spending hundreds of hours on manual data entry. We built Accofy to give that time back."
              },
              {
                icon: Shield,
                title: "Accuracy First",
                desc: "In finance, a 0.01% error is too much. Our AI ensures 99.98% accuracy in every transaction."
              },
              {
                icon: Users,
                title: "Community Led",
                desc: "We listen to our fellow accountants. Your feedback drives every single feature we build."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
