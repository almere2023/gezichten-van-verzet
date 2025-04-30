import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Flame, MapPin, Heart, Info, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('verhalen');

  // Check scroll position to change header style
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
      
      // Determine active section based on scroll position
      const sections = ['verhalen', 'kaart', 'tijdlijn', 'herdenking', 'over'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Animation variants
  const headerVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  };
  
  const logoTextVariants = {
    normal: { scale: 1 },
    hover: { 
      scale: 1.02,
      transition: { 
        yoyo: Infinity, 
        duration: 1.5,
        ease: "easeInOut" 
      }
    }
  };

  const menuItemVariants = {
    closed: { opacity: 0, y: -10 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.4
      }
    })
  };

  const MenuItems = () => {
    const items = [
      { href: "/#verhalen", label: "Verhalen", icon: <Flame className="w-4 h-4" /> },
      { href: "/#kaart", label: "Kaart", icon: <MapPin className="w-4 h-4" /> },
      { href: "/#tijdlijn", label: "Tijdlijn", icon: <ChevronDown className="w-4 h-4" /> },
      { href: "/#herdenking", label: "Herdenking", icon: <Heart className="w-4 h-4" /> },
      { href: "/#over", label: "Over", icon: <Info className="w-4 h-4" /> }
    ];

    return (
      <>
        {items.map((item, index) => (
          <motion.div
            key={item.href}
            custom={index}
            variants={menuItemVariants}
            initial="closed"
            animate="open"
            className="relative"
          >
            <Link href={item.href}>
              <div
                className={cn(
                  "flex items-center px-4 py-2 rounded-lg hover:bg-[hsla(var(--memorial-blue-700),0.5)] transition-all duration-300",
                  activeSection === item.href.replace("/#", "") && "bg-[hsla(var(--memorial-blue-800),0.5)] text-[hsl(var(--memorial-orange-300))]"
                )}
              >
                <span className="mr-2">{item.icon}</span>
                <span>{item.label}</span>
                {activeSection === item.href.replace("/#", "") && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-[hsl(var(--memorial-orange-500))] rounded-r-lg"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            </Link>
          </motion.div>
        ))}
      </>
    );
  };

  return (
    <motion.header 
      variants={headerVariants}
      initial="initial"
      animate="animate"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 text-white transition-all duration-300",
        scrolled 
          ? "bg-[hsla(var(--memorial-blue-950),0.95)] backdrop-blur-md py-2 shadow-lg" 
          : "bg-gradient-to-b from-[hsla(var(--memorial-blue-900),0.9)] to-[hsla(var(--memorial-blue-900),0.7)] py-4"
      )}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <div className="flex items-center mb-4 md:mb-0 w-full md:w-auto justify-between">
          <Link href="/">
            <motion.div 
              className="flex items-center cursor-pointer"
              whileHover="hover"
              initial="normal"
              variants={logoTextVariants}
            >
              <motion.div
                className="w-10 h-10 mr-3 flex items-center justify-center bg-gradient-to-br from-[hsl(var(--memorial-orange-400))] to-[hsl(var(--memorial-orange-600))] rounded-lg shadow-lg overflow-hidden"
                whileHover={{ 
                  scale: 1.1,
                  rotate: [0, 2, -2, 0],
                  transition: { 
                    duration: 0.6, 
                    ease: "easeInOut"
                  }
                }}
              >
                <Flame className="w-6 h-6 text-white" />
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-transparent to-white opacity-30"
                  animate={{ 
                    y: [10, -10],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{ 
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
              
              <div className="flex flex-col">
                <h1 className="text-xl md:text-2xl font-serif font-bold leading-tight tracking-wide relative">
                  <span className="relative inline-block">
                    Gezichten
                    <motion.span 
                      className="absolute -bottom-1 left-0 h-[2px] bg-[hsl(var(--memorial-orange-400))]"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                    />
                  </span>{" "}
                  <span className="relative inline-block">
                    van Verzet
                    <motion.span 
                      className="absolute -bottom-1 left-0 h-[2px] bg-[hsl(var(--memorial-orange-400))]"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    />
                  </span>
                </h1>
                <motion.div 
                  className="text-xs text-[hsl(var(--memorial-grey-300))]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  Een podcast over Nederlandse verzetshelden
                </motion.div>
              </div>
            </motion.div>
          </Link>
          
          <motion.button 
            className="md:hidden rounded-full w-10 h-10 flex items-center justify-center bg-[hsla(var(--memorial-blue-700),0.5)] hover:bg-[hsla(var(--memorial-blue-600),0.5)]"
            onClick={toggleMenu}
            whileTap={{ scale: 0.9 }}
            aria-label={isMenuOpen ? "Sluit menu" : "Open menu"}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isMenuOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
        
        <AnimatePresence>
          <motion.nav 
            className={cn(
              "flex md:items-center w-full md:w-auto",
              isMenuOpen ? "flex-col space-y-2" : "hidden md:flex md:flex-row md:space-x-1",
              "mt-4 md:mt-0 overflow-hidden"
            )}
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: isMenuOpen ? "auto" : "auto", 
              opacity: isMenuOpen || window.innerWidth >= 768 ? 1 : 0
            }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <MenuItems />
          </motion.nav>
        </AnimatePresence>
      </div>
      
      {/* Progress indicator for mobile */}
      <motion.div 
        className="absolute bottom-0 left-0 h-0.5 bg-[hsl(var(--memorial-orange-500))]"
        initial={{ width: '0%' }}
        animate={{ 
          width: `${Math.min(100, (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100)}%` 
        }}
        transition={{ duration: 0.1 }}
      />
    </motion.header>
  );
}
