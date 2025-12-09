import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ctaImage from "@/assets/cta-olive-grove.jpg";

export const CtaSection = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={ctaImage}
          alt="Beautiful Mediterranean olive grove at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <p className="font-mono text-sm tracking-widest text-background/70 mb-4">
          NOW SERVING OLIVES FROM
        </p>
        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-background mb-6">
          Andalusia, Spain
        </h2>
        <p className="font-mono text-lg text-background/80 mb-8 max-w-2xl mx-auto">
          Made by people who take olives very seriously. From our family groves to your kitchen.
        </p>
        <Button variant="hero" size="lg" asChild>
          <Link to="/about">LEARN MORE ABOUT US</Link>
        </Button>
      </div>
    </section>
  );
};
