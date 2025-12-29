import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, Shield, ChevronDown, Zap, BarChart2, ShieldCheck, Users, FileText, Globe, LifeBuoy, BookOpen, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const platformItems = [
  { title: "AI Matching", desc: "Automated transaction reconciliation", icon: Zap },
  { title: "Dashboard", desc: "Real-time financial visibility", icon: BarChart2 },
  { title: "Audit Trail", desc: "Continuous compliance tracking", icon: ShieldCheck },
];

const solutionsItems = [
  { title: "Enterprise", desc: "For large-scale global operations", icon: Globe },
  { title: "SMBs", desc: "Scalable tools for growing teams", icon: Users },
  { title: "Accountants", desc: "Professional firm management", icon: Briefcase },
];

const resourcesItems = [
  { title: "Documentation", desc: "Guides and API references", icon: FileText },
  { title: "Help Center", desc: "Support and troubleshooting", icon: LifeBuoy },
  { title: "Blog", desc: "Financial insights and news", icon: BookOpen },
];

const customersItems = [
  { title: "Case Studies", desc: "Real success stories", icon: MessageSquare },
  { title: "Reviews", desc: "What our users say", icon: Users },
];

function Briefcase(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </svg>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ListItem = ({ title, desc, icon: Icon }: any) => (
    <li>
      <NavigationMenuLink asChild>
        <a className="flex gap-3 p-3 leading-none no-underline outline-none transition-colors hover:bg-slate-50 hover:text-blue-600 rounded-lg group">
          <div className="shrink-0 w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold mb-1">{title}</div>
            <p className="text-xs leading-snug text-slate-500 line-clamp-2">
              {desc}
            </p>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );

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
          <a className="flex items-center gap-2 group cursor-pointer shrink-0">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Shield className="w-6 h-6" />
            </div>
            <span className="font-heading font-black text-2xl tracking-tight text-slate-900">
              ACCOFY
            </span>
          </a>
        </Link>

        {/* Desktop Navigation Menu */}
        <div className="hidden lg:block ml-10">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-bold text-slate-700 uppercase tracking-wider bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
                  Platform
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {platformItems.map((item) => (
                      <ListItem key={item.title} {...item} />
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-bold text-slate-700 uppercase tracking-wider bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
                  Solutions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {solutionsItems.map((item) => (
                      <ListItem key={item.title} {...item} />
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-bold text-slate-700 uppercase tracking-wider bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
                  Customers
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {customersItems.map((item) => (
                      <ListItem key={item.title} {...item} />
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-bold text-slate-700 uppercase tracking-wider bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
                  Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {resourcesItems.map((item) => (
                      <ListItem key={item.title} {...item} />
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/contact">
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-bold text-slate-700 uppercase tracking-wider transition-colors hover:text-blue-600 focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                    Contact
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="hidden lg:flex items-center gap-6 ml-auto">
          <Link href="/login">
            <a className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors uppercase tracking-wider">
              Login
            </a>
          </Link>
          <Link href="/contact">
             <Button className="rounded-md px-6 font-bold bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 uppercase tracking-widest text-xs h-11 cursor-pointer">
               Book a Demo
             </Button>
          </Link>
        </div>

        <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 shadow-xl animate-in slide-in-from-top-5 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-6">
            <div className="space-y-4">
              <div className="font-black text-xs uppercase tracking-[0.2em] text-slate-400">Platform</div>
              {platformItems.map(item => (
                <a key={item.title} href="#" className="flex items-center gap-3 py-2 text-sm font-bold text-slate-700">
                  <item.icon className="w-4 h-4 text-blue-600" /> {item.title}
                </a>
              ))}
            </div>
            <div className="space-y-4">
              <div className="font-black text-xs uppercase tracking-[0.2em] text-slate-400">Solutions</div>
              {solutionsItems.map(item => (
                <a key={item.title} href="#" className="flex items-center gap-3 py-2 text-sm font-bold text-slate-700">
                  <item.icon className="w-4 h-4 text-blue-600" /> {item.title}
                </a>
              ))}
            </div>
            <div className="h-px bg-slate-100" />
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <a className="text-sm font-bold text-slate-700 uppercase tracking-wider">Contact</a>
            </Link>
            <Link href="/demo">
              <Button className="w-full rounded-md font-bold bg-blue-600 uppercase tracking-widest text-xs h-12">Book a Demo</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
