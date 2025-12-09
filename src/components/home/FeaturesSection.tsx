import { Leaf, Clock, Award, Droplets } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Happy Olives, Happy Oil",
    description: "The best olives make the best oil. We love varietals with peppery, fruity tasting notes!",
  },
  {
    icon: Clock,
    title: "Fresh is Best",
    description: "Our olives are picked, pressed, bottled, and shipped all in the same season.",
  },
  {
    icon: Award,
    title: "Never Blended",
    description: "100% olives, nothing else. We never blend in other oils or older, less fresh olive oil.",
  },
  {
    icon: Droplets,
    title: "Extra Virgin",
    description: "Cold-pressed ASAP so the oil stays fresh, delicious, and full of healthy polyphenols.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
            THE AZAPA DIFFERENCE
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold max-w-3xl mx-auto text-balance">
            Olive oil the way it should be
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-8 bg-background rounded-sm hover-lift card-shadow"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-olive-dark mb-6">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
