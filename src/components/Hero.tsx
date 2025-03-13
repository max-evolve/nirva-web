
import Button from "@/components/ui-custom/Button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sand-50 to-white z-0"></div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-sand-100 rounded-full opacity-20 blur-3xl animate-pulse-gentle"></div>
      <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-sand-200 rounded-full opacity-20 blur-3xl animate-pulse-gentle animation-delay-300"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="subheading fade-in-element">Premium Handcrafted Candles</span>
          <h1 className="heading-1 mt-4 mb-6 fade-in-element animation-delay-200">
            Illuminate Your Mindfulness Journey
          </h1>
          <p className="paragraph mb-8 max-w-xl mx-auto fade-in-element animation-delay-300">
            Carefully crafted candles that transform your space into a sanctuary of calm and presence. Each flicker, a gentle reminder to return to the now.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 fade-in-element animation-delay-400">
            <Button variant="primary" size="lg">
              Shop Collection
            </Button>
            <Button variant="outline" size="lg">
              Our Process
            </Button>
          </div>
        </div>

        {/* Hero image */}
        <div className="mt-16 md:mt-24 max-w-4xl mx-auto slide-in-element animation-delay-500">
          <div className="relative aspect-[16/9] rounded-lg overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1608571423539-e951a50f317b?q=80&w=1920&auto=format&fit=crop"
              alt="Elegant candles arranged on a minimalist table"
              className="w-full h-full object-cover"
              width={1280}
              height={720}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
