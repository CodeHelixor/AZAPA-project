import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const categories = ["All", "Olive Oils", "Bundles", "Gift Sets"];

const products = [
  {
    id: 1,
    name: '"Drizzle"',
    subtitle: "Extra Virgin Olive Oil",
    description: "Made for eating, never heating. Perfect for finishing dishes, dressing salads, and drizzling on everything.",
    price: 21,
    category: "Olive Oils",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=800&fit=crop",
    badge: null,
    details: "750ml • Finishing Oil",
  },
  {
    id: 2,
    name: '"Sizzle"',
    subtitle: "Extra Virgin Olive Oil",
    description: "Use it every day, in every way. Your kitchen essential for sautéing, roasting, and baking.",
    price: 16,
    category: "Olive Oils",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=800&fit=crop",
    badge: "BESTSELLER",
    details: "750ml • Cooking Oil",
  },
  {
    id: 3,
    name: '"Frizzle"',
    subtitle: "High Heat Cooking Oil",
    description: "Your new high heat kitchen hero. Perfect for frying, searing, and grilling.",
    price: 14,
    category: "Olive Oils",
    image: "https://images.unsplash.com/photo-1534187886935-1e1236e856c3?w=600&h=800&fit=crop",
    badge: "NEW",
    details: "500ml • High Heat Oil",
  },
  {
    id: 4,
    name: '"The Trio"',
    subtitle: "Sizzle, Drizzle, and Frizzle",
    description: "Three oils for all your cooking, baking, frying, and dressing needs. The complete kitchen set.",
    price: 52,
    category: "Bundles",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=800&fit=crop",
    badge: "SAVE $7",
    details: "3 Bottles • Complete Set",
  },
  {
    id: 5,
    name: '"Glass Duo"',
    subtitle: "Gift Set",
    description: "Sizzle & Drizzle in one super cute box. Perfect for the olive oil lover in your life.",
    price: 49,
    category: "Gift Sets",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=600&h=800&fit=crop",
    badge: "GIFT READY",
    details: "2 Glass Bottles • Gift Box",
  },
  {
    id: 6,
    name: '"The Refill Pack"',
    subtitle: "Drizzle + Sizzle Bundle",
    description: "Stock up and save. Two of our bestselling oils at a special price.",
    price: 34,
    category: "Bundles",
    image: "https://images.unsplash.com/photo-1465362340255-e5a7bf5cca4b?w=600&h=800&fit=crop",
    badge: "VALUE",
    details: "2 Bottles • Refill Bundle",
  },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-24 text-center bg-primary/10">
        <div className="container mx-auto px-4">
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
            SHOP
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            Join the Glug Club
          </h1>
          <p className="font-mono text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium olive oils, thoughtfully crafted and shipped fresh to your door.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border sticky top-16 md:top-20 bg-background z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`font-mono text-sm tracking-wider px-6 py-3 border-b-2 transition-colors ${
                  activeCategory === category
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {filteredProducts.map((product) => (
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
                    {product.details}
                  </p>
                  <h3 className="font-serif text-2xl font-bold mb-1">{product.name}</h3>
                  <p className="font-mono text-sm text-muted-foreground mb-4">
                    {product.subtitle}
                  </p>
                  <p className="font-mono text-sm text-muted-foreground mb-6 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl font-bold">${product.price}</span>
                    <Button variant="dashed" size="sm">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
