
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-nirva-black text-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16 px-6 md:px-12">
          <div className="md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <div className="flex items-center">
                <img 
                  src="/lovable-uploads/a53b8867-51ea-4360-826d-40c22d3c98a6.png" 
                  alt="Nirva Logo" 
                  className="h-12 w-12 object-contain" 
                />
              </div>
            </Link>
            <p className="text-white/70 mb-6 max-w-md">
              Premium handcrafted candles that transform your space into a sanctuary of calm and presence.
            </p>
            <div className="flex space-x-4">
              <SocialLink href="https://www.instagram.com/nirva.life" icon={<Instagram size={18} />} label="Instagram" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4 text-nirva-gold">Navigation</h4>
            <ul className="space-y-2">
              <FooterLink href="#about">About</FooterLink>
              <FooterLink href="#products">Products</FooterLink>
              <FooterLink href="#contact">Contact</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4 text-nirva-gold">Information</h4>
            <ul className="space-y-2">
              <FooterLink href="/shipping">Shipping & Returns</FooterLink>
              <FooterLink href="/faq">FAQ</FooterLink>
              <FooterLink href="/terms">Terms & Conditions</FooterLink>
              <FooterLink href="/privacy">Privacy Policy</FooterLink>
            </ul>
          </div>
        </div>

        <div className="border-t border-nirva-gold/10 py-6 px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-white/50">
              © {currentYear} Nirva. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0">
              <p className="text-sm text-nirva-gold/60">
                Light Your Path to Serenity
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ 
  href, 
  icon, 
  label 
}: { 
  href: string; 
  icon: React.ReactNode; 
  label: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 flex items-center justify-center rounded-full bg-nirva-gold/10 hover:bg-nirva-gold/20 text-nirva-gold transition-colors duration-300"
    aria-label={label}
  >
    {icon}
  </a>
);

const FooterLink = ({ 
  href, 
  children 
}: { 
  href: string; 
  children: React.ReactNode;
}) => (
  <li>
    <a 
      href={href} 
      className="text-white/70 hover:text-nirva-gold transition-colors duration-300"
    >
      {children}
    </a>
  </li>
);

export default Footer;
