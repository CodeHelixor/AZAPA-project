import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const faqs = [
  {
    question: "How long does shipping take?",
    answer: "Orders typically ship within 1-2 business days. Standard shipping takes 3-5 days, and expedited options are available at checkout.",
  },
  {
    question: "What's the shelf life of your olive oil?",
    answer: "Our olive oil is best used within 18 months of the harvest date (printed on every bottle). Once opened, we recommend using within 3-6 months for optimal freshness.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Currently, we ship within the United States and Canada. We're working on expanding to more countries soon!",
  },
  {
    question: "Can I return or exchange products?",
    answer: "If you're not satisfied with your order, please contact us within 30 days and we'll make it right. We want you to love your olive oil!",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24-48 hours.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-24 text-center bg-primary/10">
        <div className="container mx-auto px-4">
          <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
            GET IN TOUCH
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="font-mono text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a question, feedback, or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-3xl font-bold mb-8">
                We're Here to Help
              </h2>
              <p className="font-mono text-muted-foreground mb-12 leading-relaxed">
                Whether you have a question about your order, want to learn more about our oils, or just want to share a recipe — our team is here for you.
              </p>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Mail className="h-5 w-5 text-olive-dark" />
                  </div>
                  <div>
                    <p className="font-mono font-bold mb-1">Email</p>
                    <a href="mailto:hello@azapa.com" className="font-mono text-muted-foreground hover:text-primary transition-colors">
                      hello@azapa.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Phone className="h-5 w-5 text-olive-dark" />
                  </div>
                  <div>
                    <p className="font-mono font-bold mb-1">Phone</p>
                    <a href="tel:+1-888-AZAPA" className="font-mono text-muted-foreground hover:text-primary transition-colors">
                      1-888-AZAPA
                    </a>
                    <p className="font-mono text-sm text-muted-foreground">Mon-Fri, 9am-5pm EST</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-olive-dark" />
                  </div>
                  <div>
                    <p className="font-mono font-bold mb-1">Headquarters</p>
                    <p className="font-mono text-muted-foreground">
                      123 Olive Street<br />
                      Brooklyn, NY 11201
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card p-8 md:p-12 rounded-sm card-shadow">
              <div className="flex items-center gap-3 mb-8">
                <MessageSquare className="h-6 w-6 text-primary" />
                <h3 className="font-serif text-2xl font-bold">Send a Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-sm font-bold mb-2">Name</label>
                    <Input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      required
                      className="border-2 border-dashed focus:border-solid focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-sm font-bold mb-2">Email</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      required
                      className="border-2 border-dashed focus:border-solid focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-sm font-bold mb-2">Subject</label>
                  <Input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="What's this about?"
                    required
                    className="border-2 border-dashed focus:border-solid focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block font-mono text-sm font-bold mb-2">Message</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us what's on your mind..."
                    rows={5}
                    required
                    className="border-2 border-dashed focus:border-solid focus:border-primary resize-none"
                  />
                </div>

                <Button type="submit" variant="default" size="lg" className="w-full">
                  SEND MESSAGE
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="font-mono text-sm tracking-widest text-muted-foreground mb-4">
              FAQ
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-background p-8 rounded-sm card-shadow"
              >
                <h3 className="font-serif text-xl font-bold mb-3">{faq.question}</h3>
                <p className="font-mono text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
