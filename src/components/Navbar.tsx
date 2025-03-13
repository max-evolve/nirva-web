
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "py-3 bg-nirva-black/95 backdrop-blur-md shadow-sm" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="/lovable-uploads/ea169099-2055-479a-9059-d144386f52e2.png" 
            alt="Nirva Logo" 
            className="h-10 md:h-12" 
          />
          <span className="font-serif text-xl md:text-2xl font-medium tracking-tight text-nirva-gold">
            Nirva
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink href="#about">About</NavLink>
          <NavLink href="#products">Products</NavLink>
          <NavLink href="#journal">Journal</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-nirva-gold focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X size={24} className="transition-all duration-300" />
          ) : (
            <Menu size={24} className="transition-all duration-300" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-nirva-black/95 transition-all duration-500 ease-in-out transform ${
          isMobileMenuOpen
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full justify-center items-center space-y-8 p-8">
          <img 
            src="/lovable-uploads/ea169099-2055-479a-9059-d144386f52e2.png" 
            alt="Nirva Logo" 
            className="h-24 mb-6" 
          />
          <MobileNavLink href="#about" onClick={() => setIsMobileMenuOpen(false)}>
            About
          </MobileNavLink>
          <MobileNavLink href="#products" onClick={() => setIsMobileMenuOpen(false)}>
            Products
          </MobileNavLink>
          <MobileNavLink href="#journal" onClick={() => setIsMobileMenuOpen(false)}>
            Journal
          </MobileNavLink>
          <MobileNavLink href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
            Contact
          </MobileNavLink>
        </div>
      </div>
    </header>
  );
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="text-sm font-medium uppercase tracking-wide text-nirva-gold transition-all duration-300 hover:text-nirva-gold-light"
  >
    {children}
  </a>
);

const MobileNavLink = ({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    onClick={onClick}
    className="text-2xl font-serif text-nirva-gold transition-all duration-300 hover:text-nirva-gold-light"
  >
    {children}
  </a>
);

export default Navbar;
