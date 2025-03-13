
import { useState } from "react";
import Button from "@/components/ui-custom/Button";
import { toast } from "sonner";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Thank you for subscribing to our newsletter!");
      setEmail("");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section className="section-padding bg-sand-100">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto">
          <div className="glass-card bg-white/60 rounded-lg p-10 md:p-16">
            <div className="text-center mb-8">
              <span className="subheading fade-in-element">Stay Connected</span>
              <h2 className="heading-3 mt-4 mb-6 fade-in-element animation-delay-100">
                Subscribe to Our Journal
              </h2>
              <p className="paragraph fade-in-element animation-delay-200">
                Join our community and receive mindfulness tips, exclusive offers, and early access to new releases.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto fade-in-element animation-delay-300">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 border border-sand-200 focus:border-sand-400 focus:outline-none focus:ring-1 focus:ring-sand-400"
                />
                <Button type="submit" disabled={isLoading} className="min-w-24">
                  {isLoading ? "Subscribing..." : "Subscribe"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-center sm:text-left">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
