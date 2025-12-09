import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink, Store, Globe } from "lucide-react";

const onlineRetailers = [
  {
    name: "Amazon",
    description: "Fast shipping with Prime",
    url: "#",
    logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=200&h=100&fit=crop",
  },
  {
    name: "Whole Foods Market",
    description: "Available in select locations",
    url: "#",
    logo: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=200&h=100&fit=crop",
  },
  {
    name: "Thrive Market",
    description: "Member pricing available",
    url: "#",
    logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=100&fit=crop",
  },
];

const regions = [
  {
    name: "Northeast",
    stores: [
      { name: "Whole Foods - Manhattan", address: "250 7th Ave, New York, NY", type: "Grocery" },
      { name: "Eataly NYC", address: "200 5th Ave, New York, NY", type: "Specialty" },
      { name: "Fairway Market", address: "2328 12th Ave, New York, NY", type: "Grocery" },
    ],
  },
  {
    name: "West Coast",
    stores: [
      { name: "Bristol Farms", address: "606 Fair Oaks Ave, South Pasadena, CA", type: "Grocery" },
      { name: "Erewhon Market", address: "7660 Beverly Blvd, Los Angeles, CA", type: "Specialty" },
      { name: "Rainbow Grocery", address: "1745 Folsom St, San Francisco, CA", type: "Grocery" },
    ],
  },
  {
    name: "Midwest",
    stores: [
      { name: "Mariano's", address: "333 E Benton Pl, Chicago, IL", type: "Grocery" },
      { name: "Eataly Chicago", address: "43 E Ohio St, Chicago, IL", type: "Specialty" },
      { name: "Lunds & Byerlys", address: "1450 W Lake St, Minneapolis, MN", type: "Grocery" },
    ],
  },
  {
    name: "South",
    stores: [
      { name: "Central Market", address: "4001 N Lamar Blvd, Austin, TX", type: "Specialty" },
      { name: "Whole Foods - Atlanta", address: "650 Ponce De Leon Ave, Atlanta, GA", type: "Grocery" },
      { name: "Lucky's Market", address: "1459 NW 23rd Ave, Gainesville, FL", type: "Grocery" },
    ],
  },
];

const WhereToBuy = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-24 text-center bg-primary/10">
        <div className="container mx-auto px-4">
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
            FIND US
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            Where to Buy
          </h1>
          <p className="font-mono text-lg text-muted-foreground max-w-2xl mx-auto">
            Find Azapa at your favorite retailers or shop directly from us for the freshest experience.
          </p>
        </div>
      </section>

      {/* Shop Direct CTA */}
      <section className="py-16 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <Globe className="h-12 w-12 mx-auto mb-6 text-primary" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Shop Direct for the Freshest Oil
            </h2>
            <p className="font-mono text-background/70 mb-8">
              When you order from us, your oil ships directly from our warehouse — no middlemen, no waiting on shelves.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="/products">SHOP AZAPA.COM</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Online Retailers */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
              ONLINE
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Shop Online Retailers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {onlineRetailers.map((retailer, index) => (
              <a
                key={index}
                href={retailer.url}
                className="group bg-card p-8 rounded-sm border-2 border-dashed border-border hover:border-solid hover:border-primary transition-all duration-300 text-center"
              >
                <div className="h-20 flex items-center justify-center mb-4 bg-muted rounded-sm overflow-hidden">
                  <Store className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{retailer.name}</h3>
                <p className="font-mono text-sm text-muted-foreground mb-4">
                  {retailer.description}
                </p>
                <span className="inline-flex items-center gap-2 font-mono text-sm text-primary">
                  Shop Now <ExternalLink className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locator */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
              IN-STORE
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Find a Store Near You
            </h2>
            <p className="font-mono text-muted-foreground max-w-xl mx-auto">
              Azapa is available at select grocery stores and specialty retailers across the country.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {regions.map((region, index) => (
              <div key={index} className="bg-background p-8 rounded-sm card-shadow">
                <h3 className="font-serif text-2xl font-bold mb-6 pb-4 border-b border-border">
                  {region.name}
                </h3>
                <ul className="space-y-6">
                  {region.stores.map((store, storeIndex) => (
                    <li key={storeIndex} className="flex gap-4">
                      <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-mono font-bold">{store.name}</p>
                        <p className="font-mono text-sm text-muted-foreground">{store.address}</p>
                        <span className="inline-block mt-1 font-mono text-xs bg-primary/20 text-primary-foreground px-2 py-0.5 rounded-full">
                          {store.type}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
              FOR BUSINESSES
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Interested in Carrying Azapa?
            </h2>
            <p className="font-mono text-muted-foreground mb-8">
              We'd love to partner with you. Get in touch to learn about wholesale pricing and distribution.
            </p>
            <Button variant="outline" size="lg" asChild>
              <a href="/contact">CONTACT WHOLESALE</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhereToBuy;
