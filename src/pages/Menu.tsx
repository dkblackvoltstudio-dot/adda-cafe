import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Flame, Sparkles, MessageCircle } from 'lucide-react';

const dailySpecial = {
  title: "Today's Special: Chef's Masala Dosa",
  description: "Crispy crepe made from fermented rice and lentil batter, served with spicy sambar and fresh coconut chutney.",
  price: "₹180",
};

const valueCombos = [
  {
    id: 1,
    title: 'The Adda Special',
    description: 'Corn Paneer Sandwich + Fresh Watermelon Juice',
    price: '₹249',
    tags: ['veg', 'chef'],
  },
  {
    id: 2,
    title: 'Spicy Evening',
    description: 'Cheese Chili Toast + Cold Coffee',
    price: '₹199',
    tags: ['veg', 'spicy'],
  },
];

const menuCategories = [
  {
    title: 'Quick Bites',
    items: [
      { id: 101, name: 'Corn Paneer Sandwich', desc: 'Grilled to perfection with loaded paneer and corn.', price: '₹120', tags: ['veg', 'chef'] },
      { id: 102, name: 'Cheese Chili Toast', desc: 'Crispy buttered toast with melted cheese and green chilies.', price: '₹100', tags: ['veg', 'spicy'] },
      { id: 103, name: 'French Fries', desc: 'Classic salted potato fries.', price: '₹90', tags: ['veg'] },
    ]
  },
  {
    title: 'Mains',
    items: [
      { id: 201, name: 'Authentic White Sauce Pasta', desc: 'Penne tossed in creamy rich sauce with bell peppers.', price: '₹220', tags: ['veg'] },
      { id: 202, name: 'Spicy Arrabiata Pasta', desc: 'Classic red sauce pasta with a fiery kick.', price: '₹210', tags: ['veg', 'spicy'] },
      { id: 203, name: 'Paneer Butter Masala Bowl', desc: 'Served with rice or breads.', price: '₹250', tags: ['veg', 'chef'] },
    ]
  },
  {
    title: 'Beverages',
    items: [
      { id: 301, name: 'Classic Cold Coffee', desc: 'Thick, creamy, and chilled.', price: '₹110', tags: ['veg'] },
      { id: 302, name: 'Masala Chai', desc: 'The fuel for every Adda.', price: '₹40', tags: ['veg'] },
      { id: 303, name: 'Fresh Watermelon Juice', desc: 'No added sugar.', price: '₹90', tags: ['veg'] },
    ]
  }
];

export function Menu() {
  const getTagIcon = (tag: string) => {
    switch (tag) {
      case 'veg': return <span className="inline-flex items-center gap-1 text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200"><Leaf className="w-3 h-3"/> Pure Veg</span>;
      case 'spicy': return <span className="inline-flex items-center gap-1 text-xs text-red-700 bg-red-50 px-2 py-0.5 rounded-full border border-red-200"><Flame className="w-3 h-3"/> Spicy</span>;
      case 'chef': return <span className="inline-flex items-center gap-1 text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200"><Sparkles className="w-3 h-3"/> Chef's Pick</span>;
      default: return null;
    }
  };

  const WhatsAppButton = ({ text = "Order" }: { text?: string }) => (
    <a 
      href="https://wa.me/910000000000?text=I'd like to order..." 
      target="_blank" 
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded bg-brand-primary px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-black transition-colors hover:bg-amber-600"
    >
      <MessageCircle className="h-4 w-4" />
      {text}
    </a>
  );

  return (
    <div className="min-h-screen bg-brand-dark pb-24">
      {/* Page Header */}
      <div className="bg-[#111] border-b border-[#222] py-16 text-center text-[#e8e8e8]">
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl mb-4 text-[#e8e8e8]">Our Menu</h1>
        <p className="opacity-70 max-w-xl mx-auto px-4">
          Crafted with love, served with warmth. Explore our handpicked selection of comfort foods and beverages.
        </p>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mt-[-30px] relative z-10">
        
        {/* Daily Special Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-brand-primary p-1 rounded-sm shadow-xl mb-12"
        >
          <div className="border border-[#c5a059] bg-brand-primary p-6 text-black flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-black/10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="h-3 w-3" /> Special of the day
              </div>
              <h2 className="font-display text-2xl font-bold mb-2">{dailySpecial.title}</h2>
              <p className="text-black/70 text-sm max-w-md">{dailySpecial.description}</p>
            </div>
            <div className="flex flex-col items-center sm:items-end shrink-0">
              <span className="text-3xl font-bold mb-2">{dailySpecial.price}</span>
              <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-black px-4 py-2 text-sm font-bold text-white uppercase tracking-widest transition-colors hover:bg-black/80">Order Special</a>
            </div>
          </div>
        </motion.div>

        {/* Value Combos */}
        <div className="mb-16">
          <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold text-[#e8e8e8] mb-8 border-b border-[#333] pb-4">Value Combos</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {valueCombos.map((combo) => (
              <div key={combo.id} className="bg-[#1a1a1a] p-6 border border-[#333] rounded flex flex-col opacity-90 hover:opacity-100 transition-opacity">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-sm tracking-tight text-[#e8e8e8] uppercase">{combo.title}</h3>
                  <span className="font-bold text-brand-primary">{combo.price}</span>
                </div>
                <p className="text-[11px] opacity-60 mb-4 flex-1">{combo.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {combo.tags.map(tag => <span key={tag}>{getTagIcon(tag)}</span>)}
                </div>
                <WhatsAppButton text="ADD" />
              </div>
            ))}
          </div>
        </div>

        {/* Menu Categories */}
        <div className="space-y-16">
          {menuCategories.map((category) => (
            <div key={category.title}>
              <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold text-[#e8e8e8] mb-8 border-b border-[#333] pb-4">
                {category.title}
              </h2>
              <div className="space-y-6">
                {category.items.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row justify-between gap-4 py-2 border-b border-[#222] last:border-0 hover:bg-[#1a1a1a] p-4 transition-colors rounded -mx-4 items-start sm:items-center">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-sm text-[#e8e8e8] uppercase">{item.name}</h3>
                        <div className="flex gap-1 shrink-0">
                          {item.tags.map(tag => <span key={tag} className="shrink-0">{getTagIcon(tag)}</span>)}
                        </div>
                      </div>
                      <p className="text-[11px] opacity-50">{item.desc}</p>
                    </div>
                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                      <span className="font-bold text-brand-primary w-16">{item.price}</span>
                      <WhatsAppButton text="ADD" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
