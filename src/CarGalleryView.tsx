import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Gauge, Zap, Navigation, Weight, X as CloseIcon } from 'lucide-react';
import { Car, CARS } from './data';
import { MediaGallery } from './MediaGallery';

interface Props {
  car: Car;
  onBack: () => void;
  onCarClick: (car: Car) => void;
}

export const CarGalleryView: React.FC<Props> = ({ car, onBack, onCarClick }) => {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [car]);

  const relatedCars = CARS.filter(c => c.id !== car.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Hero */}
      <div className="relative h-screen w-full overflow-hidden">
        <img src={car.url} alt={car.title} className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/30 to-brand-bg/10" />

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
          Back to Terminal
        </button>

        {/* Title */}
        <div className="absolute bottom-16 left-0 right-0 px-8 md:px-16 z-10">
          <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest block mb-2">
            {car.category} // {car.origin}
          </span>
          <h1 className="font-display text-6xl md:text-9xl uppercase leading-none mb-4 neon-glow">
            {car.title}
          </h1>
          <p className="font-mono text-[11px] text-brand-muted uppercase tracking-widest">{car.spec}</p>
        </div>
      </div>

      {/* Specs + Description */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Spec sheet */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-brand-accent rounded-full" />
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">スペックシート // Spec Sheet</span>
            </div>
            <div className="space-y-4">
              {[
                { icon: <Gauge className="w-4 h-4" />, label: 'Engine', value: car.engine },
                { icon: <Zap className="w-4 h-4" />, label: 'Power', value: car.power },
                { icon: <Navigation className="w-4 h-4" />, label: 'Drivetrain', value: car.drivetrain },
                { icon: <Weight className="w-4 h-4" />, label: 'Kerb Weight', value: car.weight },
                { icon: <span className="font-mono text-[10px] font-bold">Y</span>, label: 'Year', value: car.year },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 border-b border-brand-border pb-4">
                  <div className="w-8 h-8 bg-white/5 flex items-center justify-center rounded-sm text-brand-accent shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="font-mono text-[9px] text-brand-muted uppercase tracking-widest mb-0.5">{label}</p>
                    <p className="font-sans text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Description */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-brand-accent rounded-full" />
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">テキスト // Notes</span>
            </div>
            <p className="text-brand-muted leading-relaxed text-base">{car.description}</p>
            <div className="mt-10 pt-6 border-t border-brand-border">
              <span className="font-mono text-[9px] text-brand-muted/50 uppercase tracking-widest">
                Photographed by Old-Cool Media // Tokyo Division
              </span>
            </div>
          </motion.div>
        </div>

        {/* Media Gallery Section */}
        <div className="mb-24">
          <MediaGallery key={car.id} images={car.gallery} />
        </div>

        {/* Archive Grid */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-2 h-2 bg-brand-accent rounded-full" />
            <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">アーカイブ // From the Archive</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCars.map((related, i) => (
              <motion.div
                key={related.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative aspect-[4/3] overflow-hidden tech-border cursor-pointer"
                onClick={() => onCarClick(related)}
              >
                <img
                  src={related.url}
                  alt={related.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-0 left-0 p-4">
                  <span className="font-mono text-[9px] text-brand-accent uppercase tracking-widest block mb-1">{related.category}</span>
                  <h3 className="font-display text-lg uppercase">{related.title}</h3>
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
