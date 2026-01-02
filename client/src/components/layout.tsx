import { Link, useLocation } from "wouter";
import { Menu, X, Cpu, Github, Twitter, Linkedin } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/domains", label: "Domains" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/20 selection:text-primary">
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-border/50 py-3 shadow-sm"
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 group">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:scale-105 transition-transform duration-300">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight group-hover:text-primary transition-colors">
                Orpus Labs
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary relative py-1",
                    location === link.href
                      ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-100"
                      : "text-muted-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-center"
                  )}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Button size="sm" variant="default" className="font-medium px-6">
              Get Started
            </Button>
          </div>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] pt-12">
              <div className="flex flex-col gap-6">
                 <Link href="/">
                  <a className="flex items-center gap-2 mb-4" onClick={() => setIsOpen(false)}>
                    <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold font-display">Orpus Labs</span>
                  </a>
                </Link>
                {links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <a
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-primary border-b border-border/40 pb-2",
                        location === link.href
                          ? "text-primary border-primary"
                          : "text-muted-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </a>
                  </Link>
                ))}
                <div className="mt-4">
                  <Button className="w-full" size="lg">Get Started</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      <main className="flex-grow pt-20 animate-in fade-in-50 duration-500">
        {children}
      </main>

      <footer className="bg-muted/30 border-t border-border mt-20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="text-lg font-bold font-display">Orpus Labs</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pioneering the future of robotics, AI, and interactive entertainment. Building tomorrow, today.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Domains</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/domains"><a className="hover:text-primary transition-colors">Games</a></Link></li>
                <li><Link href="/domains"><a className="hover:text-primary transition-colors">Robotics</a></Link></li>
                <li><Link href="/domains"><a className="hover:text-primary transition-colors">Robo Parts</a></Link></li>
                <li><Link href="/domains"><a className="hover:text-primary transition-colors">Artificial Intelligence</a></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about"><a className="hover:text-primary transition-colors">About Us</a></Link></li>
                <li><Link href="/team"><a className="hover:text-primary transition-colors">Team</a></Link></li>
                <li><Link href="/contact"><a className="hover:text-primary transition-colors">Careers</a></Link></li>
                <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact</a></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5"/></a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="w-5 h-5"/></a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-5 h-5"/></a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Orpus Labs. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-foreground">Privacy Policy</a>
              <a href="#" className="hover:text-foreground">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
