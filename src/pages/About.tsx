import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Leaf, Heart, Award, Users } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";
import teamImage from "@/assets/team-image.jpg";

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We work with groves that practice regenerative agriculture and protect local ecosystems.",
  },
  {
    icon: Heart,
    title: "Quality First",
    description: "Every bottle is tested for freshness, flavor, and purity before it reaches your kitchen.",
  },
  {
    icon: Award,
    title: "Transparency",
    description: "We put the harvest date on every bottle so you know exactly how fresh your oil is.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We partner directly with family farms, ensuring fair prices and lasting relationships.",
  },
];

const timeline = [
  { year: "2018", event: "Founded with a mission to bring truly fresh olive oil to home cooks" },
  { year: "2019", event: "Partnered with our first family groves in Andalusia, Spain" },
  { year: "2020", event: "Launched our signature squeeze bottles for easier cooking" },
  { year: "2022", event: "Expanded to Portugal and grew our community to 100k+ customers" },
  { year: "2024", event: "Introduced high-heat cooking oil and snacks line" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={aboutHero}
            alt="Olive harvesting in Mediterranean grove"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="font-mono text-sm tracking-widest text-background/70 mb-4">
            OUR STORY
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-background mb-6">
            Made by People Who Take Olives Very Seriously
          </h1>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-6">
              OUR MISSION
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8 leading-tight">
              We believe everyone deserves access to truly fresh, high-quality olive oil — not the stale, blended stuff that's been sitting on shelves for years.
            </h2>
            <p className="font-mono text-lg text-muted-foreground leading-relaxed">
              That's why we source directly from family groves, bottle at peak freshness, and ship straight to your door. No middlemen, no mystery, just pure Mediterranean goodness.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
              WHAT WE STAND FOR
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-8 bg-background rounded-sm hover-lift card-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6">
                  <value.icon className="h-8 w-8 text-olive-dark" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{value.title}</h3>
                <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
                THE TEAM
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                A Small Team with a Big Passion
              </h2>
              <p className="font-mono text-muted-foreground mb-6 leading-relaxed">
                We're a team of food lovers, olive oil nerds, and sustainability advocates. From our headquarters in New York, we work directly with farmers across the Mediterranean to bring you the freshest olive oil possible.
              </p>
              <p className="font-mono text-muted-foreground mb-8 leading-relaxed">
                We taste every harvest, visit every grove, and obsess over every detail — because we believe great olive oil can transform the way you cook and eat.
              </p>
              <Button variant="outline" size="lg">
                JOIN OUR TEAM ➛
              </Button>
            </div>
            <div className="relative">
              <img
                src={teamImage}
                alt="Azapa team in olive grove"
                className="w-full rounded-sm card-shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
              OUR JOURNEY
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">How We Got Here</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-8 mb-8 last:mb-0">
                <div className="flex-shrink-0 w-20">
                  <span className="font-serif text-2xl font-bold text-primary">{item.year}</span>
                </div>
                <div className="flex-1 pb-8 border-b border-border last:border-0">
                  <p className="font-mono text-lg">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
