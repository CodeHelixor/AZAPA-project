import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "This is hands down the best olive oil I've ever tasted. The freshness is incredible!",
    author: "Sarah M.",
    title: "Home Chef",
    rating: 5,
  },
  {
    quote: "I use Azapa for everything - cooking, baking, and finishing. It's a game changer.",
    author: "Chef Marcus",
    title: "Restaurant Owner",
    rating: 5,
  },
  {
    quote: "Finally, olive oil that tastes like it should. Fresh, peppery, and absolutely delicious.",
    author: "Emily R.",
    title: "Food Blogger",
    rating: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
            WHAT PEOPLE SAY
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            Loved by Chefs & Home Cooks
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-sm border-2 border-dashed border-border hover:border-solid hover:border-primary transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-xl leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div>
                <p className="font-mono font-bold">{testimonial.author}</p>
                <p className="font-mono text-sm text-muted-foreground">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
