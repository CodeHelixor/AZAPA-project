import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: '"Drizzle"',
    subtitle: "Extra Virgin Olive Oil",
    description: "Made for eating, never heating. Perfect for finishing dishes.",
    price: "$21",
    type: "Finishing Oil",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=800&fit=crop",
    badge: null,
  },
  {
    id: 2,
    name: '"Sizzle"',
    subtitle: "Extra Virgin Olive Oil",
    description: "Use it every day, in every way. Your kitchen essential.",
    price: "$16",
    type: "Cooking Oil",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=800&fit=crop",
    badge: "BESTSELLER",
  },
  {
    id: 3,
    name: '"Frizzle"',
    subtitle: "High Heat Cooking Oil",
    description: "Your new high heat kitchen hero for frying and searing.",
    price: "$14",
    type: "High Heat Oil",
    image: "https://images.unsplash.com/photo-1534187886935-1e1236e856c3?w=600&h=800&fit=crop",
    badge: "NEW",
  },
];

export const ProductShowcase = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
            *Drip* *Drip*
          </p>
          <h2 className="font-serif text-4xl md:text-6xl font-bold">
            Our Olive Oil Collection
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-card rounded-sm overflow-hidden hover-lift card-shadow"
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground font-mono text-xs font-bold tracking-wider px-3 py-1.5 rounded-full">
                  {product.badge}
                </div>
              )}

              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="font-mono text-xs tracking-wider text-muted-foreground mb-2">
                  {product.type}
                </p>
                <h3 className="font-serif text-2xl font-bold mb-1">{product.name}</h3>
                <p className="font-mono text-sm text-muted-foreground mb-4">
                  {product.subtitle}
                </p>
                <p className="font-mono text-sm text-muted-foreground mb-6">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-bold">{product.price}</span>
                  <Button variant="dashed" size="sm">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/products">Shop All ➛</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
