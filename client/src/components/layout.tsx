import { Link, useLocation } from "wouter";
import { NAV_LINKS, SITE_NAME, CONTACT_EMAIL } from "@/lib/content";
import { Menu, X, Instagram, Linkedin, Facebook } from "lucide-react";
import { useState, useEffect } from "react";
import luxuryTexture from "@assets/generated_images/luxury_black_and_gold_texture_background.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20 selection:text-foreground font-sans">
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${
          scrolled ? "bg-white/95 backdrop-blur-md border-border py-4 shadow-sm" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/">
            <a className="font-serif text-2xl md:text-3xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
              Web <span className="text-gold">247</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className={`text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors ${
                  location === link.href ? "text-primary border-b border-primary" : "text-foreground/80"
                }`}>
                  {link.label}
                </a>
              </Link>
            ))}
            <a 
              href="#contact" 
              className="px-6 py-2 bg-foreground text-background hover:bg-primary hover:text-foreground transition-all duration-300 font-medium text-sm uppercase tracking-wide"
            >
              Get a Quote
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border p-6 md:hidden flex flex-col space-y-4 shadow-xl animate-in slide-in-from-top-5">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className="text-lg font-medium py-2 border-b border-border/50 hover:text-primary hover:pl-2 transition-all">
                  {link.label}
                </a>
              </Link>
            ))}
            <a 
              href="#contact" 
              className="mt-4 px-6 py-3 bg-foreground text-background text-center font-medium uppercase tracking-wide hover:bg-primary hover:text-foreground transition-colors"
            >
              Get a Quote
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Luxury Footer */}
      <footer className="relative text-white overflow-hidden">
        {/* Background Texture */}
        <div 
          className="absolute inset-0 z-0 opacity-100"
          style={{
            backgroundImage: `url(${luxuryTexture})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        {/* Dark Overlay for readability */}
        <div className="absolute inset-0 bg-black/85 z-10" />

        <div className="relative z-20 container mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <Link href="/">
                <a className="font-serif text-3xl md:text-4xl font-bold tracking-tighter text-white mb-6 inline-block">
                  Web <span className="text-gold">247</span>
                </a>
              </Link>
              <p className="text-white/60 max-w-md text-lg leading-relaxed mb-8">
                Elevating Halifax small businesses with premium, affordable web design and managed hosting.
                <br />
                <span className="text-gold italic mt-2 block">Premium look. Small business price.</span>
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-full hover:bg-gold hover:text-black hover:border-gold transition-all duration-300">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-full hover:bg-gold hover:text-black hover:border-gold transition-all duration-300">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-full hover:bg-gold hover:text-black hover:border-gold transition-all duration-300">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif text-xl mb-6 text-white">Services</h4>
              <ul className="space-y-4">
                {NAV_LINKS.slice(1).map(link => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <a className="text-white/60 hover:text-gold transition-colors text-sm uppercase tracking-wide">
                        {link.label}
                      </a>
                    </Link>
                  </li>
                ))}
                <li>
                  <a href="#" className="text-white/60 hover:text-gold transition-colors text-sm uppercase tracking-wide">
                    Custom Development
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-xl mb-6 text-white">Contact</h4>
              <ul className="space-y-4 text-white/60">
                <li>Halifax, Nova Scotia</li>
                <li>Canada</li>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold transition-colors">
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Web 247. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}