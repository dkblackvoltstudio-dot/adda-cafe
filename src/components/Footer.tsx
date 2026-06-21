import React from 'react';
import { NavLink } from 'react-router-dom';
import { Coffee, MapPin, Phone, Instagram, Facebook, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 bg-[#111] border-t border-[#333] text-[#e8e8e8] pt-16 pb-24 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Coffee className="h-6 w-6 text-brand-primary" />
              <span className="font-display text-2xl font-bold tracking-tight">Adda Cafe</span>
            </div>
            <p className="opacity-70 text-sm leading-relaxed">
              Durgapur's favorite community space for friends to debate, laugh, and relax over great food.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-brand-primary">Find Us</h3>
            <ul className="space-y-3 text-sm opacity-70">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-brand-primary opacity-80" />
                <span>Bamunara, Durgapur,<br />West Bengal 713212</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand-primary opacity-80" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-brand-primary opacity-80" />
                <span>Mon-Sun: 11:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-brand-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm opacity-70">
              <li><NavLink to="/menu" className="hover:text-white transition-colors">Digital Menu</NavLink></li>
              <li><NavLink to="/about" className="hover:text-white transition-colors">Our Story</NavLink></li>
              <li><NavLink to="/gallery" className="hover:text-white transition-colors">Gallery</NavLink></li>
              <li><a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Order on WhatsApp</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 text-brand-primary">Follow the Vibe</h3>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-[#e8e8e8] hover:bg-brand-primary hover:text-black transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-[#e8e8e8] hover:bg-brand-primary hover:text-black transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#333] opacity-40 pt-8 flex flex-col md:flex-row items-center justify-between text-xs">
          <p>© {new Date().getFullYear()} Adda Cafe. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-2 md:mt-0">
            <span>Made with</span>
            <Coffee className="h-3 w-3" />
            <span>in Durgapur</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
