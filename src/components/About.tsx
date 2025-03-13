
import { Flame, Leaf, Droplets } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-padding bg-nirva-black-light">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="subheading text-nirva-gold fade-in-element">Our Philosophy</span>
          <h2 className="heading-2 mt-4 mb-6 text-white fade-in-element animation-delay-100">
            Mindfulness in Every Flicker
          </h2>
          <p className="paragraph text-white/80 fade-in-element animation-delay-200">
            At Nirva, we believe in the profound connection between our spaces and our state of mind. 
            Our candles are more than just beautiful objects—they're mindfulness tools that help anchor you to the present moment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <FeatureCard 
            icon={<Flame size={32} className="text-nirva-gold" />}
            title="Slow-Burning"
            description="Our proprietary wax blend burns slowly and evenly, allowing you to enjoy up to 60 hours of gentle illumination."
          />
          <FeatureCard 
            icon={<Leaf size={32} className="text-nirva-gold" />}
            title="Sustainable"
            description="Ethically sourced materials and plastic-free packaging reflects our commitment to mindful consumption."
          />
          <FeatureCard 
            icon={<Droplets size={32} className="text-nirva-gold" />}
            title="Pure Scents"
            description="Essential oil blends crafted by master perfumers to create atmospheres that promote calm and presence."
          />
        </div>

        <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="fade-in-element">
              <span className="subheading text-nirva-gold">Our Story</span>
              <h3 className="heading-3 mt-3 mb-6 text-white">Crafted with Intention</h3>
              <p className="paragraph mb-6 text-white/80">
                Founded in 2020, Nirva was born from a simple observation: in our increasingly digital and distracted world, the ritual of lighting a candle offers a powerful way to return to the present.
              </p>
              <p className="paragraph mb-6 text-white/80">
                Each of our candles is hand-poured in small batches, using a proprietary blend of soy and coconut waxes. We work closely with perfumers to create scent profiles that subtly transform your space without overwhelming your senses.
              </p>
              <p className="paragraph text-white/80">
                The result is not just a candle, but an invitation to slow down and be present.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative rounded-lg overflow-hidden shadow-lg slide-in-element border border-nirva-gold/20">
              <img
                src="https://images.unsplash.com/photo-1608571424266-d2f246d73d88?q=80&w=1920&auto=format&fit=crop"
                alt="Artisan hand-pouring wax into candle container"
                className="w-full h-full object-cover"
                width={600}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
}) => {
  return (
    <div className="bg-nirva-black p-8 rounded-lg border border-nirva-gold/20 shadow-sm transition-all duration-300 hover:shadow-md slide-in-element animation-delay-300">
      <div className="mb-5">{icon}</div>
      <h3 className="font-serif text-xl font-medium mb-3 text-white">{title}</h3>
      <p className="text-white/70">{description}</p>
    </div>
  );
};

export default About;
