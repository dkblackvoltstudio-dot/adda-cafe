import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play } from 'lucide-react';
import { cn } from '../utils';
import { ImageWithLoader } from '../components/ImageWithLoader';

const reviews = [
  {
    id: 1,
    name: 'Rahul Bhattacharya',
    role: 'Local Foodie',
    image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150',
    quote: "The Corn Paneer Sandwich here is unmatched. It's my go-to spot every weekend. The vibe is exactly what Durgapur needed!"
  },
  {
    id: 2,
    name: 'Sneha Roy',
    role: 'Student',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    quote: "Perfect place for an Adda with friends. We tried the authentic pasta and it was incredibly flavorful."
  }
];

const galleryItems = [
  { id: 1, category: 'Food', image: 'https://images.unsplash.com/photo-1541513904808-8e682283aede?auto=format&fit=crop&q=80&w=600' },
  { id: 2, category: 'Vibe', image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=600' },
  { id: 3, category: 'Happy Faces', image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=600' },
  { id: 4, category: 'Food', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=600' },
  { id: 5, category: 'Vibe', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600' },
  { id: 6, category: 'Happy Faces', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600' },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Food', 'Vibe', 'Happy Faces'];

  const filteredGallery = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      {/* Header */}
      <div className="bg-[#111] border-b border-[#222] py-16 text-center text-[#e8e8e8]">
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl mb-4 text-[#e8e8e8]">Gallery & Reviews</h1>
        <p className="opacity-70 max-w-xl mx-auto px-4">
          Proof is in the pictures, and trust is in the reviews. Look around.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        {/* Customer Spotlight */}
        <div className="mb-24">
          <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold text-center text-[#e8e8e8] mb-12">Customer Spotlight</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {reviews.map((review) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#111] p-6 md:p-8 rounded-sm shrink-0 shadow-sm border-t border-[#333] flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left"
              >
                <ImageWithLoader src={review.image} alt={review.name} className="w-24 h-24 rounded-full object-cover shrink-0 border-2 border-brand-primary" containerClassName="w-24 h-24 shrink-0 rounded-full" />
                <div>
                  <p className="opacity-70 mb-4 italic leading-relaxed">"{review.quote}"</p>
                  <h4 className="font-bold text-[#e8e8e8]">{review.name}</h4>
                  <p className="text-xs text-brand-primary font-bold uppercase tracking-wider">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Video Testimonials */}
        <div className="mb-24">
           <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold text-center text-[#e8e8e8] mb-12">Moments in Motion</h2>
           <div className="relative rounded-sm overflow-hidden bg-[#111] border border-[#333] aspect-video max-w-4xl mx-auto group cursor-pointer shadow-xl">
             <ImageWithLoader src="https://images.unsplash.com/photo-1544025162-8111144c20aa?auto=format&fit=crop&q=80&w=1200" alt="Video thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" containerClassName="w-full h-full" />
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-20 h-20 rounded-full bg-brand-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                 <Play className="w-8 h-8 text-black ml-2" />
               </div>
             </div>
             <div className="absolute bottom-6 left-6 text-[#e8e8e8]">
               <span className="bg-brand-primary text-black text-xs font-bold uppercase tracking-widest px-2 py-1 rounded-sm mb-2 inline-block">Watch</span>
               <h3 className="font-display text-2xl font-bold">"The pasta is amazing!"</h3>
             </div>
           </div>
        </div>

        {/* Categorized Gallery */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold text-center text-[#e8e8e8] mb-8">Our Visual Story</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-xs uppercase tracking-widest font-bold transition-all",
                  activeCategory === cat 
                    ? "bg-brand-primary text-black" 
                    : "bg-[#111] text-[#e8e8e8] border border-[#333] hover:bg-[#1a1a1a]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {filteredGallery.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="aspect-square rounded-sm overflow-hidden relative group bg-[#111]"
                >
                  <ImageWithLoader src={item.image} alt={item.category} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" containerClassName="w-full h-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-brand-primary font-bold uppercase tracking-widest text-xs">{item.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
