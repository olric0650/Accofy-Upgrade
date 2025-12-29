import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, Shield } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white border-b border-slate-200 py-3 shadow-sm"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Shield className="w-6 h-6" />
            </div>
            <span className="font-heading font-black text-2xl tracking-tight text-slate-900">
              ACCOFY
            </span>
          </a>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {["Platform", "Solutions", "Customers", "Resources"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wider"
            >
              {item}
            </a>
          ))}
          <Link href="/contact">
            <a className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wider">
              Contact
            </a>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <Link href="/login">
            <a className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wider">
              Login
            </a>
          </Link>
          <Link href="/demo">
             <Button className="rounded-md px-6 font-bold bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 uppercase tracking-widest text-xs h-11">
               Book a Demo
             </Button>
          </Link>
        </div>

        <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 shadow-xl animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-6">
            {["Platform", "Solutions", "Customers", "Resources"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-bold text-slate-700 uppercase tracking-wider"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="h-px bg-slate-100" />
            <Link href="/demo">
              <Button className="w-full rounded-md font-bold bg-blue-600">Book a Demo</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
