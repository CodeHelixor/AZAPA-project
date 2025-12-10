import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, Leaf } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <img 
              src="/AZAPA_logo.png" 
              alt="AZAPA Logo" 
              className="h-10 w-auto mb-4"
            />
            <p className="font-mono text-sm text-background/70 mb-6 leading-relaxed">
              Premium extra virgin olive oil, crafted with care from the finest Mediterranean olives.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/70 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-background/70 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="font-mono text-sm font-bold tracking-wider mb-6">SHOP</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/products" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  Olive Oils
                </Link>
              </li>
              <li>
                <Link to="/products" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  Gift Sets
                </Link>
              </li>
              <li>
                <Link to="/products" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  Bundles
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-mono text-sm font-bold tracking-wider mb-6">COMPANY</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/where-to-buy" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  Where to Buy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="font-mono text-sm text-background/70 hover:text-primary transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="font-mono text-sm font-bold tracking-wider mb-6">STAY FRESH</h4>
            <p className="font-mono text-sm text-background/70 mb-4">
              Join our newsletter for recipes, tips, and exclusive offers.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-transparent border-2 border-dashed border-background/30 px-4 py-3 font-mono text-sm placeholder:text-background/40 focus:border-primary focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground font-mono font-bold text-sm tracking-wider py-3 px-6 hover:bg-primary/90 transition-colors"
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-xs text-background/50">
              © 2024 Azapa. All rights reserved.
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-background/50">
              <Leaf className="h-4 w-4 text-primary" />
              <span>Sustainably sourced from Mediterranean groves</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
