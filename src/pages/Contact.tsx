import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, MessageCircle, Clock, ChevronDown } from 'lucide-react';
import { cn } from '../utils';

const faqs = [
  {
    question: "Do you have parking?",
    answer: "Yes, easy parking is available right in front of the cafe and along the adjacent street."
  },
  {
    question: "Do you take party orders?",
    answer: "Yes, contact us for bulk orders. We can cater for birthdays, anniversaries, and small get-togethers."
  },
  {
    question: "Is it family-friendly?",
    answer: "Absolutely! We have comfortable seating and a warm environment perfect for families and children."
  },
  {
    question: "Do you offer pure veg options?",
    answer: "Yes, we have a dedicated section of pure veg items prepared with utmost care and strict hygiene."
  }
];

export function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      {/* Header */}
      <div className="bg-[#111] border-b border-[#222] py-16 text-center text-[#e8e8e8]">
        <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl mb-4 text-[#e8e8e8]">Contact & Location</h1>
        <p className="opacity-70 max-w-xl mx-auto px-4">
          Drop by for a coffee, or drop a text to reserve your spot.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 grid lg:grid-cols-2 gap-12">
        
        {/* Left Col: Info & Map Placeholder */}
        <div>
          <div className="bg-[#111] p-8 rounded border border-[#333] mb-8">
            <h2 className="font-display text-2xl font-bold mb-6 border-b border-[#333] pb-4 text-[#e8e8e8]">Reach Out</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#1a1a1a] border border-[#333] p-3 rounded-full text-brand-primary shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#e8e8e8] mb-1">Address</h3>
                  <p className="opacity-70 leading-relaxed text-sm">
                    Shop-4, Opposite City Center,<br />
                    Bamunara Main Road,<br />
                    Durgapur, West Bengal 713212
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#1a1a1a] border border-[#333] p-3 rounded-full text-brand-primary shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#e8e8e8] mb-1">Phone</h3>
                  <p className="opacity-70 leading-relaxed text-sm">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#1a1a1a] border border-[#333] p-3 rounded-full text-brand-primary shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-[#e8e8e8] mb-1">Hours</h3>
                  <p className="opacity-70 leading-relaxed text-sm">Everyday: 11:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-[#333]">
              <h3 className="font-bold text-[#e8e8e8] mb-4">How to Reach Us (Guide)</h3>
              <ul className="space-y-3 text-sm opacity-70">
                <li className="flex gap-3"><span className="font-bold text-brand-primary">1.</span> Head towards Bamunara Main Road.</li>
                <li className="flex gap-3"><span className="font-bold text-brand-primary">2.</span> Locate the big milestone opposite the old pharmacy.</li>
                <li className="flex gap-3"><span className="font-bold text-brand-primary">3.</span> Turn left into the lane; we are at Shop-4 with the bright sign.</li>
              </ul>
            </div>
          </div>

          <a 
            href="https://wa.me/910000000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white p-6 rounded-sm shadow-xl flex items-center justify-center gap-4 transition-colors"
          >
            <MessageCircle className="w-8 h-8" />
            <div className="text-left">
              <span className="block font-bold text-lg">Chat with us on WhatsApp</span>
              <span className="block text-white/80 text-sm">For queries or pre-orders</span>
            </div>
          </a>
        </div>

        {/* Right Col: FAQs */}
        <div>
          <h2 className="text-xs uppercase tracking-[0.4em] opacity-40 font-bold text-[#e8e8e8] mb-8 border-b border-[#333] pb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-[#111] border border-[#333] rounded overflow-hidden">
                <button
                  className="w-full px-6 py-4 text-left flex justify-between items-center bg-[#111] hover:bg-[#1a1a1a] transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-bold text-[#e8e8e8] pr-4">{faq.question}</span>
                  <ChevronDown className={cn("shrink-0 w-5 h-5 opacity-50 transition-transform duration-300", openFaq === index && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 pt-0 opacity-70 text-sm leading-relaxed border-t border-[#333] mt-2 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-[#1a1a1a] border border-[#333] rounded text-center">
             <MapPin className="w-10 h-10 mx-auto text-brand-primary mb-4" />
             <h3 className="font-display text-2xl font-bold mb-2 text-[#e8e8e8]">Find Us On Google Maps</h3>
             <p className="opacity-70 mb-6 text-sm">Get exact directions straight to our doorstep.</p>
             <button className="bg-brand-primary hover:bg-[#a38040] text-black px-8 py-3 rounded font-bold transition-colors text-xs uppercase tracking-widest">
               Open Map
             </button>
          </div>
        </div>

      </div>
    </div>
  );
}
