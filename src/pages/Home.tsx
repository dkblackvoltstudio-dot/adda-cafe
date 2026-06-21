import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, ArrowRight, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithLoader } from '../components/ImageWithLoader';

const signatureItems = [
  {
    id: 1,
    title: 'Corn Paneer Sandwich',
    tag: 'The Crowd Favorite',
    description: 'Crispy structural perfection loaded with creamy paneer and sweet corn.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'Cheese Chili Toast',
    tag: 'The Spicy Choice',
    description: 'A fiery, cheesy delight on artisanal toast that perfectly kicks off the gossip.',
    image: 'https://images.unsplash.com/photo-1541513904808-8e682283aede?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'Authentic Pasta',
    tag: 'The Comfort Food',
    description: 'Rich, creamy sauce clinging to perfectly al dente pasta. Pure warmth.',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=800',
  },
];

const socialFeed = [
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=400',
];

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full mt-[-64px] flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <ImageWithLoader
            src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=2000"
            alt="Adda Cafe Atmosphere"
            className="h-full w-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Trust Indicator */}
            <div className="mb-6 flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md border border-white/20">
              <span className="flex text-amber-400">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </span>
              <span className="text-white/90">Rated 4.8 by 30+ local foodies in Durgapur</span>
            </div>

            <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-7xl mb-6">
              Where Stories Begin <br/> <span className="text-brand-primary italic">Over Coffee.</span>
            </h1>
            <p className="max-w-2xl text-lg text-gray-200 sm:text-xl mb-10 leading-relaxed">
              Your favorite local hangout in Bamunara for deep conversations, endless debates, and Durgapur's best comfort food.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="inline-flex items-center justify-center rounded-sm bg-brand-primary px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-amber-600 shadow-lg shadow-brand-primary/20">
                Explore The Menu <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-sm bg-white/5 backdrop-blur-md border border-white/20 px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-[#e8e8e8] transition-colors hover:bg-white/10">
                Order via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Three Section */}
      <section className="py-24 bg-brand-dark border-t border-[#222]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold mb-2">The Signature Three</h2>
            <p className="font-display text-4xl mb-8 leading-tight italic text-[#e8e8e8]">
              Our culinary triumphs that have become an absolute staple for the regulars.<br className="hidden md:block"/> Uncompromising taste and pure comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {signatureItems.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col items-center text-center"
              >
                <div className="aspect-square w-48 sm:w-56 overflow-hidden rounded-full border-2 border-[var(--color-brand-primary)] p-1 bg-[#1a1a1a] mb-6 relative">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <ImageWithLoader src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" containerClassName="w-full h-full" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-[#1a1a1a] border border-[#333] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-primary rounded-full shadow-lg">
                    {item.tag}
                  </div>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#e8e8e8] mb-2">{item.title}</h3>
                <p className="opacity-60 leading-relaxed mb-4 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/menu" className="inline-flex items-center font-bold text-brand-primary hover:text-amber-600 transition-colors uppercase tracking-widest text-xs border-b border-brand-primary pb-1">
              View Full Menu <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Social Feed */}
      <section className="py-24 bg-brand-dark border-t border-[#222] text-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex justify-center mb-4">
              <Instagram className="h-8 w-8 text-brand-primary" />
            </div>
            <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold mb-3">@ADDA_CAFE_DURGAPUR</h2>
            <p className="font-display text-4xl leading-tight italic text-[#e8e8e8]">Join The Adda</p>
            <p className="text-sm opacity-60 mt-4">Tag us to be featured on our moody wall.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {socialFeed.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="aspect-square relative group overflow-hidden bg-[#111] rounded-sm"
              >
                <ImageWithLoader src={img} alt="Social feed post" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" containerClassName="w-full h-full" />
                <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="h-8 w-8 text-brand-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
