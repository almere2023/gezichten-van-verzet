import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Radio } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-[hsl(var(--memorial-blue-900))] text-white p-4 md:px-8 shadow-md relative z-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center mb-4 md:mb-0 w-full md:w-auto justify-between">
          <Link href="/">
            <div className="flex items-center">
              <div className="w-10 h-10 mr-3 flex items-center justify-center bg-[hsl(var(--memorial-orange-500))] rounded-full">
                <Radio className="w-5 h-5" />
              </div>
              <h1 className="text-xl md:text-2xl font-serif font-bold">Gezichten van Verzet</h1>
            </div>
          </Link>
          <button 
            className="md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Sluit menu" : "Open menu"}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        <nav 
          className={cn(
            "flex flex-col md:flex-row md:items-center md:space-x-6 space-y-4 md:space-y-0 w-full md:w-auto",
            isMenuOpen ? "block" : "hidden md:flex",
            "mt-4 md:mt-0"
          )}
        >
          <Link href="/#verhalen">
            <a className={cn(
              "hover:text-[hsl(var(--memorial-orange-300))] transition-colors duration-200", 
              location === "/#verhalen" && "text-[hsl(var(--memorial-orange-300))]"
            )}>
              Verhalen
            </a>
          </Link>
          <Link href="/#kaart">
            <a className={cn(
              "hover:text-[hsl(var(--memorial-orange-300))] transition-colors duration-200", 
              location === "/#kaart" && "text-[hsl(var(--memorial-orange-300))]"
            )}>
              Kaart
            </a>
          </Link>
          <Link href="/#herdenking">
            <a className={cn(
              "hover:text-[hsl(var(--memorial-orange-300))] transition-colors duration-200", 
              location === "/#herdenking" && "text-[hsl(var(--memorial-orange-300))]"
            )}>
              Herdenking
            </a>
          </Link>
          <Link href="/#over">
            <a className={cn(
              "hover:text-[hsl(var(--memorial-orange-300))] transition-colors duration-200", 
              location === "/#over" && "text-[hsl(var(--memorial-orange-300))]"
            )}>
              Over
            </a>
          </Link>
        </nav>
      </div>
    </header>
  );
}
