import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronRight, X as CloseIcon } from 'lucide-react';
import { Article, Car, CARS } from './data';
import { MediaGallery } from './MediaGallery';

interface Props {
  article: Article;
  onBack: () => void;
  onCarClick: (car: Car) => void;
}

export const ArticleView: React.FC<Props> = ({ article, onBack, onCarClick }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [article]);

  const relatedCars = CARS.filter(c => article.relatedCarSlugs.includes(c.slug));

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Hero */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/40 to-brand-bg/10" />

        {/* Close Button / Back */}
        <button
          onClick={onBack}
          className="absolute top-8 right-8 z-[60] flex items-center justify-center w-12 h-12 bg-black/60 border border-white/10 text-white hover:text-brand-accent transition-all group rounded-full"
          title="Close"
        >
          <CloseIcon className="w-6 h-6 group-hover:rotate-90 transition-transform" />
        </button>

        <button
          onClick={onBack}
          className="absolute top-8 left-8 z-[60] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
          Back to Journal
        </button>

        {/* Article meta + title */}
        <div className="absolute bottom-12 left-0 right-0 px-8 md:px-16 z-10 max-w-4xl">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-[9px] uppercase tracking-widest bg-brand-accent text-black px-2 py-1">{article.tag}</span>
            <span className="font-mono text-[10px] text-brand-muted uppercase tracking-widest">{article.date}</span>
          </div>
          <h1 className="font-display text-4xl md:text-7xl uppercase leading-tight neon-glow">
            {article.title}
          </h1>
        </div>
      </div>

      {/* Article body */}
      <div className="max-w-3xl mx-auto px-8 md:px-0 py-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-brand-muted text-lg leading-relaxed mb-12 border-l-2 border-brand-accent pl-6 italic"
        >
          {article.excerpt}
        </motion.p>

        <div className="space-y-8">
          {article.body.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="text-white/80 leading-relaxed text-base"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Article Gallery */}
        <div className="mt-16">
          <MediaGallery key={article.id} images={article.gallery} />
        </div>

        {/* Author / credit */}
        <div className="mt-16 pt-8 border-t border-brand-border flex items-center justify-between">
          <span className="font-mono text-[9px] text-brand-muted/50 uppercase tracking-widest">
            Old-Cool Media Editorial — Tokyo Division
          </span>
          <span className="font-mono text-[9px] text-brand-muted/50 uppercase tracking-widest">
            {article.date}
          </span>
        </div>
      </div>

      {/* Related Gallery */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <div className="border-t border-brand-border pt-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-brand-accent rounded-full" />
                <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">関連ギャラリー // Related Gallery</span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl uppercase">
                Featured <span className="text-brand-accent">Builds</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCars.map((car, i) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative aspect-[4/3] overflow-hidden tech-border cursor-pointer"
                onClick={() => onCarClick(car)}
              >
                <img
                  src={car.url}
                  alt={car.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-70" />
                <div className="absolute bottom-0 left-0 p-4">
                  <span className="font-mono text-[9px] text-brand-accent uppercase tracking-widest block mb-1">{car.category}</span>
                  <h3 className="font-display text-lg uppercase leading-tight">{car.title}</h3>
                  <span className="font-mono text-[8px] text-brand-muted/60 uppercase tracking-widest">{car.spec}</span>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-1 font-mono text-[9px] text-brand-accent uppercase tracking-widest">
                    View Gallery <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
                <div className="absolute inset-0 border border-brand-accent/0 group-hover:border-brand-accent/40 transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
