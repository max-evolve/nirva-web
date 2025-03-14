
import Button from "@/components/ui-custom/Button";
import { useIsMobile } from "@/hooks/use-mobile";

const Hero = () => {
  const isMobile = useIsMobile();

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background with lighter color */}
      <div className="absolute inset-0 bg-[#232323] z-0"></div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-nirva-gold/10 rounded-full blur-3xl animate-pulse-gentle"></div>
      <div className="absolute bottom-1/4 left-1/3 w-48 h-48 bg-nirva-gold/10 rounded-full blur-3xl animate-pulse-gentle animation-delay-300"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative mb-8 inline-block">
            <img 
              src="/lovable-uploads/4c251cbe-2133-43d3-a952-555aab3e1f31.png" 
              alt="Nirva Logo" 
              className={`${isMobile ? 'h-16' : 'h-20'} relative z-10 fade-in-element`}
            />
          </div>
          <h1 className="heading-1 mt-4 mb-6 text-white fade-in-element animation-delay-200">
            Light Your Path to Serenity
          </h1>
          <p className="paragraph mb-8 max-w-xl mx-auto text-white/80 fade-in-element animation-delay-300">
            Carefully crafted candles that transform your space into a sanctuary of calm and presence. Each flicker, a gentle reminder to return to the now.
          </p>
        </div>

        {/* Hero image - optimized for mobile */}
        <div className="mt-12 md:mt-24 max-w-4xl mx-auto slide-in-element animation-delay-500">
          <div className="relative aspect-[16/9] md:aspect-[16/9] rounded-lg overflow-hidden shadow-lg border border-nirva-gold/20">
            <img
              src="https://images.unsplash.com/photo-1603006905393-c274f57424b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1280&h=720&q=80"
              alt="Elegant candles arranged on a minimalist table"
              className="w-full h-full object-cover"
              width={1280}
              height={720}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
