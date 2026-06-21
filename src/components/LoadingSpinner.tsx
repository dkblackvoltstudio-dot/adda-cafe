import React from 'react';
import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';

export function LoadingSpinner({ fullScreen = false }: { fullScreen?: boolean }) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="text-brand-primary"
      >
        <Coffee className="w-12 h-12" />
      </motion.div>
      <p className="text-brand-primary font-display font-medium tracking-widest uppercase text-xs animate-pulse">
        Brewing...
      </p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0a]">
        {content}
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center items-center p-12 min-h-[400px]">
      {content}
    </div>
  );
}
