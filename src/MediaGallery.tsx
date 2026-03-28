import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

interface MediaGalleryProps {
  images: string[];
}

export const MediaGallery: React.FC<MediaGalleryProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Reset state on images change
  useEffect(() => {
    setCurrentIndex(0);
    setIsLightboxOpen(false);
  }, [images]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 bg-brand-accent rounded-full" />
        <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">ギャラリー // Gallery</span>
      </div>

      {/* Main Carousel */}
      <div className="relative aspect-[16/9] group overflow-hidden tech-border bg-brand-card">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover cursor-zoom-in"
            onClick={() => setIsLightboxOpen(true)}
          />
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

        {/* Controls */}
        <div className="absolute inset-x-4 bottom-4 flex justify-between items-center z-10">
          <div className="flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="w-10 h-10 bg-black/60 border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-black transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="w-10 h-10 bg-black/60 border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:text-black transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <button
            onClick={() => setIsLightboxOpen(true)}
            className="w-10 h-10 bg-black/60 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Counter */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 border border-white/10 font-mono text-[10px] tracking-widest z-10">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`aspect-video relative overflow-hidden tech-border transition-all duration-300 ${
              currentIndex === idx ? 'ring-2 ring-brand-accent opacity-100' : 'opacity-40 hover:opacity-100'
            }`}
          >
            <img src={img} className="w-full h-full object-cover" alt={`Thumb ${idx}`} />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-8 backdrop-blur-sm"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              className="absolute top-8 right-8 text-white hover:text-brand-accent transition-colors z-[110]"
              onClick={() => setIsLightboxOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>

            <button
              className="absolute left-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/5 hover:bg-white/10 flex items-center justify-center rounded-full transition-colors z-[110]"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              className="absolute right-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/5 hover:bg-white/10 flex items-center justify-center rounded-full transition-colors z-[110]"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-full max-h-full object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
