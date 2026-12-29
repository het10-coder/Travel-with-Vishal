import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogoMark, EASE_PREMIUM } from './MotionPrimitives';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setVisible(false), reduced ? 240 : 1050);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="twv-preloader-editorial"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: EASE_PREMIUM } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f4f1ea] px-6"
        >
          <div className="bg-linen-dots pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            >
              <BrandLogoMark className="h-36 w-36 sm:h-44 sm:w-44" />
            </motion.div>
            <div className="relative mt-2 h-6 w-56 overflow-hidden">
              <div className="absolute bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#112d26]/15" />
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.88, ease: EASE_PREMIUM }}
                className="absolute bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#112d26] via-[#c29b57] to-[#d95d39]"
              />
              <motion.svg
                initial={{ x: -24 }}
                animate={{ x: 196 }}
                transition={{ duration: 0.88, ease: EASE_PREMIUM }}
                viewBox="0 0 46 22"
                className="absolute bottom-1 h-4 w-9"
                fill="none"
              >
                <path d="M4 15 L6 9 L14 4 L30 4 L36 9 L42 11 L42 16 L4 16 Z" fill="#112d26" />
                <path d="M15 6 L28 6 L33 10 L13 10 Z" fill="#e2c896" />
                <circle cx="13" cy="17" r="3.2" fill="#d95d39" />
                <circle cx="34" cy="17" r="3.2" fill="#d95d39" />
              </motion.svg>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
