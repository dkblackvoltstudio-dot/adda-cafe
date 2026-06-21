import React from 'react';
import { NavLink } from 'react-router-dom';
import { Coffee, Menu, X, Phone, MapPin, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery & Reviews', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#222] bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-2">
            <Coffee className="h-6 w-6 text-brand-primary" />
            <span className="font-display italic text-2xl font-bold tracking-tight text-brand-primary">Adda Cafe</span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex md:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'text-sm font-bold tracking-widest uppercase transition-colors hover:text-brand-primary',
                    isActive ? 'text-brand-primary border-b border-brand-primary pb-1' : 'text-[#e8e8e8] opacity-60 hover:opacity-100'
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-[#222] bg-[#0a0a0a] shadow-lg md:hidden"
          >
            <nav className="flex flex-col p-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'px-4 py-3 text-base font-bold uppercase tracking-widest transition-colors',
                      isActive ? 'bg-[#1a1a1a] text-brand-primary rounded-sm' : 'text-[#e8e8e8] opacity-60 hover:bg-[#1a1a1a] hover:opacity-100 rounded-sm'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick-Action Bar for Mobile (Floating at bottom) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-brand-primary shadow-[0_-4px_20px_rgba(0,0,0,0.5)] pb-safe md:hidden">
        <div className="flex justify-around items-center h-16">
          <a href="tel:+910000000000" className="flex flex-col items-center justify-center w-full h-full text-black">
            <Phone className="h-5 w-5 mb-1" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Call Now</span>
          </a>
          <div className="w-[1px] h-8 bg-black/20" />
          <a href="/contact" className="flex flex-col items-center justify-center w-full h-full text-black">
            <MapPin className="h-5 w-5 mb-1" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Directions</span>
          </a>
          <div className="w-[1px] h-8 bg-black/20" />
          <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center w-full h-full text-black">
            <ShoppingBag className="h-5 w-5 mb-1" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Order Online</span>
          </a>
        </div>
      </div>
    </>
  );
}
