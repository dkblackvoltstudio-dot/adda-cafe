import React from 'react';
import { motion } from 'motion/react';
import { LeafyGreen, UtensilsCrossed, HeartHandshake, Quote } from 'lucide-react';
import { ImageWithLoader } from '../components/ImageWithLoader';

export function About() {
  const promises = [
    {
      icon: <LeafyGreen className="h-8 w-8 text-brand-primary" />,
      title: 'Freshness Guaranteed',
      desc: 'We source local ingredients daily. Stale is never an option. Freshness is our baseline.'
    },
    {
      icon: <UtensilsCrossed className="h-8 w-8 text-brand-primary" />,
      title: 'Authentic Taste',
      desc: 'Authentic recipes combined with a modern twist, bringing nostalgia to every single bite.'
    },
    {
      icon: <HeartHandshake className="h-8 w-8 text-brand-primary" />,
      title: 'True Hospitality',
      desc: 'Professional service that feels like home. You are not a customer; you are a guest at our Adda.'
    }
  ];

  return (
    <div className="w-full bg-[#0a0a0a] pb-24">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithLoader
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2000"
            alt="Coffee pouring"
            className="h-full w-full object-cover"
            containerClassName="w-full h-full"
          />
          <div className="absolute inset-0 bg-brand-dark/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 pt-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-6xl mb-6">
              More Than Just A Cafe
            </h1>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-[-60px] relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#111] p-8 md:p-12 shadow-xl border-l-4 border-brand-primary rounded-sm"
        >
          {/* The Concept of Adda */}
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-brand-primary italic mb-6">The Concept of "Adda"</h2>
            <p className="text-lg opacity-70 leading-relaxed italic">
              In Bengal, an <strong>"Adda"</strong> isn't just a gathering—it's an emotion. It's the place where friends debate politics, discuss sports, share laughter, and dissect the meaning of life, all over a hot cup of tea or coffee. When we opened Adda Cafe in Durgapur, we didn't just want to serve food; we wanted to build a sanctuary for these moments. A community space where memories are made.
            </p>
          </div>

          <hr className="border-[#333] border-t-2 border-dotted mb-16" />

          {/* Our Promise */}
          <div className="mb-16">
            <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold mb-12 text-center text-[#e8e8e8]">Our Pillars</h2>
            <div className="grid md:grid-cols-3 gap-10">
              {promises.map((promise, i) => (
                <div key={i} className="text-center group">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#1a1a1a] border border-[#333] mb-6 group-hover:bg-brand-primary transition-colors duration-300">
                    <div className="group-hover:text-black transition-colors duration-300">
                      {promise.icon}
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#e8e8e8] mb-3">{promise.title}</h3>
                  <p className="opacity-70 leading-relaxed text-sm">{promise.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Meet The Team */}
          <div className="bg-[#1a1a1a] rounded-sm p-8 md:p-12 border border-[#333] flex flex-col md:flex-row items-center gap-10">
            <div className="shrink-0">
              <ImageWithLoader 
                src="https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400" 
                alt="Cafe Owner" 
                className="w-48 h-48 rounded-full object-cover shadow-lg border-4 border-[#333]"
                containerClassName="w-48 h-48 rounded-full"
              />
            </div>
            <div>
              <Quote className="h-10 w-10 text-brand-primary opacity-50 mb-4" />
              <p className="font-display text-2xl font-medium text-[#e8e8e8] leading-tight mb-6 italic">
                "We poured our hearts into building a place that feels like your second home. We absolutely love serving the people of Durgapur!"
              </p>
              <div>
                <h4 className="font-bold text-[#e8e8e8]">The Adda Team</h4>
                <p className="text-sm opacity-50 uppercase tracking-wider mt-1">Founders</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
