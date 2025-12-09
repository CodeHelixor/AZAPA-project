import { Leaf } from "lucide-react";

export const MarqueeSection = () => {
  const facts = [
    "Now Serving Olives from: Andalusia, Spain",
    "Harvesting Season: October - January",
    "100% Extra Virgin Olive Oil",
    "Fresh Harvest, Never Blended",
    "Cold-Pressed Within 24 Hours",
  ];

  return (
    <section className="bg-primary py-4 overflow-hidden">
      <div className="flex animate-marquee">
        {[...facts, ...facts].map((fact, index) => (
          <div key={index} className="flex items-center gap-6 mx-8 whitespace-nowrap">
            <Leaf className="h-4 w-4 text-primary-foreground/70" />
            <span className="font-mono text-sm tracking-wider text-primary-foreground">
              {fact}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
