import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-olive-oil.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Premium olive oil bottles with fresh olives and Mediterranean scenery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl stagger-children">
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4 animate-fade-in-up opacity-0">
            PREMIUM EXTRA VIRGIN OLIVE OIL
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-6 animate-fade-in-up opacity-0 text-balance">
            Olive oil so fresh, you can taste it.
          </h1>
          <p className="font-mono text-lg text-muted-foreground mb-8 max-w-lg animate-fade-in-up opacity-0">
            Harvested fresh from Mediterranean groves, bottled at peak flavor, delivered to your door.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0">
            <Button variant="hero" size="lg" asChild>
              <Link to="/products">SHOP NOW</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/about">OUR STORY</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
