import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-border/50 shadow-sm"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-white shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all">
            <Sparkles size={18} />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">Soul Sync</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/use-cases" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Use Cases
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Pricing
          </Link>
          <div className="h-4 w-[1px] bg-border mx-2"></div>
          <Link href="/auth/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Sign In
          </Link>
          <Link href="/auth/signup">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 border border-primary/50">
              Get Started Free
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border shadow-lg p-4 flex flex-col gap-4 glass">
          <Link href="/use-cases" className="text-sm font-medium p-2" onClick={() => setMobileMenuOpen(false)}>
            Use Cases
          </Link>
          <Link href="/pricing" className="text-sm font-medium p-2" onClick={() => setMobileMenuOpen(false)}>
            Pricing
          </Link>
          <Link href="/auth/login" className="text-sm font-medium p-2" onClick={() => setMobileMenuOpen(false)}>
            Sign In
          </Link>
          <Link href="/auth/signup" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Get Started Free
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}
