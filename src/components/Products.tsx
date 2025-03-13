
import Button from "@/components/ui-custom/Button";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  burnTime: string;
  weight: string;
  top_notes: string;
  heart_notes: string;
  base_notes: string;
};

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Calm Meadow",
    description: "A blend of fresh grass, wildflowers, and a hint of morning dew.",
    price: 42,
    image: "https://images.unsplash.com/photo-1646697139465-9b7fe8c793be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400&q=80",
    burnTime: "50-60 hours",
    weight: "240g",
    top_notes: "Bergamot, Lemon",
    heart_notes: "Lavender, Wildflowers",
    base_notes: "Moss, Cedar",
  },
  {
    id: 2,
    name: "Dusk Meditation",
    description: "Warm amber and sandalwood create a perfect atmosphere for evening reflection.",
    price: 48,
    image: "https://images.unsplash.com/photo-1639872094735-37b91cbe719a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400&q=80",
    burnTime: "55-65 hours",
    weight: "240g",
    top_notes: "Cardamom, Pink Pepper",
    heart_notes: "Amber, Vanilla",
    base_notes: "Sandalwood, Patchouli",
  },
  {
    id: 3,
    name: "Morning Ritual",
    description: "Invigorating blend of citrus and herbs to start your day with intention.",
    price: 42,
    image: "https://images.unsplash.com/photo-1644514135118-9a77a82f0fcd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=400&q=80",
    burnTime: "50-60 hours",
    weight: "240g",
    top_notes: "Grapefruit, Bergamot",
    heart_notes: "Mint, Rosemary",
    base_notes: "Green Tea, Vetiver",
  },
];

const Products = () => {
  return (
    <section id="products" className="section-padding">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="subheading fade-in-element">Our Collection</span>
          <h2 className="heading-2 mt-4 mb-6 fade-in-element animation-delay-100">
            Mindfully Crafted Candles
          </h2>
          <p className="paragraph fade-in-element animation-delay-200">
            Each candle is hand-poured in small batches using our signature blend of sustainable waxes and premium essential oils.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {featuredProducts.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              animationDelay={index * 100 + 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ 
  product, 
  animationDelay 
}: { 
  product: Product; 
  animationDelay: number;
}) => {
  return (
    <div 
      className={`bg-white rounded-lg overflow-hidden shadow-sm transition-all duration-500 hover:shadow-md slide-in-element`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          width={400}
          height={400}
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-serif text-xl font-medium">{product.name}</h3>
          <span className="font-medium">${product.price}</span>
        </div>
        <p className="text-sm text-foreground/70 mb-5">{product.description}</p>
        
        <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Burn Time</p>
            <p className="text-sm font-medium">{product.burnTime}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Weight</p>
            <p className="text-sm font-medium">{product.weight}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Notes</p>
            <p className="text-sm font-medium">Complex</p>
          </div>
        </div>
        
        <Button variant="outline" className="w-full">
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default Products;
