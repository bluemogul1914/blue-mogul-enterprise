import { Link, useLocation } from "wouter";
import { Menu, X, Shield } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#2a2a2a] py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container-padding flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-[#00ff88] rounded-lg text-black group-hover:bg-[#00cc6a] transition-colors">
            <Shield className="h-6 w-6" />
          </div>
          <span className={cn(
            "text-xl font-display font-bold tracking-tight text-[#f5f5f5]"
          )}>
            Blue Mogul
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors",
                location === item.href
                  ? "text-[#f5f5f5] font-semibold border-b-2 border-[#00ff88]"
                  : "text-[#888888] hover:text-[#00ff88]"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/client-portal">
            <Button className="bg-[#00ff88] text-black hover:bg-[#00cc6a] font-semibold shadow-lg shadow-[#00ff88]/20">
              Client Portal
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-[#888888] hover:text-[#00ff88] transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-[#2a2a2a] shadow-xl md:hidden animate-in slide-in-from-top-5">
          <div className="flex flex-col p-4 space-y-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "px-4 py-2 rounded-sm text-sm font-medium transition-colors hover:bg-[#141414]",
                  location === item.href
                    ? "text-[#00ff88] bg-[#141414]"
                    : "text-[#888888]"
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/client-portal" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-[#00ff88] text-black hover:bg-[#00cc6a]">Client Portal</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
