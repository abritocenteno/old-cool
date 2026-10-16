import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Youtube, 
  Mail, 
  ChevronRight, 
  ArrowUpRight,
  Play,
  MapPin,
  Calendar
} from 'lucide-react';
import { cn } from './lib/utils';
import { CARS, ARTICLES, Car, Article } from './data';
import { CarGalleryView } from './CarGalleryView';
import { ArticleView } from './ArticleView';
import { VideoGalleryView } from './VideoGalleryView';

// --- Components ---

const Navbar = ({ onHome }: { onHome: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Gallery // ギャラリー', href: '#portfolio' },
    { name: 'Cinema // 映画', href: '#video' },
    { name: 'Journal // 記事', href: '#articles' },
  ];

  const scrollToSection = (href: string) => {
    onHome();
    setIsMobileMenuOpen(false);
    // Wait for view update then scroll
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass py-3 border-b border-brand-accent/20" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={onHome}>
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-brand-accent rounded-full opacity-20 animate-pulse" />
            <div className="w-8 h-8 bg-brand-accent flex items-center justify-center rounded-sm rotate-45 z-10">
              <span className="text-black font-black text-lg -rotate-45">古</span>
            </div>
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="font-mono font-bold text-xl tracking-tighter uppercase">Old-Cool</span>
            <span className="text-[8px] font-mono text-brand-accent uppercase tracking-[0.2em]">Tokyo Division</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-[10px] font-mono uppercase tracking-widest hover:text-brand-accent transition-colors flex flex-col items-center"
            >
              <span className="opacity-50 text-[8px] mb-1">{link.name.split(' // ')[1]}</span>
              <span>{link.name.split(' // ')[0]}</span>
            </a>
          ))}
          <button 
            onClick={() => scrollToSection('#contact')}
            className="bg-brand-accent text-white px-6 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all neon-border"
          >
            Book Session
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-card border-b border-brand-border p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-mono uppercase tracking-widest"
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => scrollToSection('#contact')}
              className="bg-brand-accent text-black px-6 py-3 text-sm font-bold uppercase tracking-widest"
            >
              Book Shoot
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TickerStrip = () => {
  const items = [
    'Nissan Skyline GT-R R34', 'Toyota Supra A80', 'Mazda RX-7 FD3S', 
    'Honda NSX NA1', 'Nissan Silvia S15', 'Toyota AE86 Trueno', 
    'Subaru Impreza STi', 'Mitsubishi Lancer Evo', 'Honda Integra Type-R',
    'Mazda 323F BG', 'Nissan 180SX', 'Toyota Chaser JZX100',
  ];
  const doubled = [...items, ...items];

  return (
    <div className="w-full overflow-hidden border-y border-brand-border py-3 bg-brand-card">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
        className="flex gap-12 whitespace-nowrap w-max"
      >
        {doubled.map((item, i) => (
          <span key={i} className="font-mono text-[10px] uppercase tracking-widest text-brand-muted flex items-center gap-3">
            <span className="text-brand-accent">◆</span> {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute top-20 right-10 kanji-bg text-6xl">日本の車文化</div>
      <div className="absolute bottom-20 left-10 kanji-bg text-6xl">ミッドナイト</div>
      <div className="absolute inset-0 z-0">
        <img src="/gallery_r34.png" alt="Hero" className="w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/30 to-brand-bg/60" />
        <div className="scanline" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-brand-accent" />
            <span className="font-mono text-brand-accent text-[10px] uppercase tracking-[0.5em]">Tokyo // Wangan // Midnight</span>
            <div className="h-px w-12 bg-brand-accent" />
          </div>
          <h1 className="font-display text-7xl md:text-[10rem] uppercase leading-none mb-4 neon-glow">
            Old-<span className="text-brand-accent italic">Cool</span>
          </h1>
          <div className="flex flex-col items-center mb-10">
            <span className="text-4xl font-serif opacity-20 mb-4">オールドクール</span>
            <p className="max-w-xl mx-auto text-brand-muted text-sm md:text-base font-mono uppercase tracking-widest leading-relaxed">
              Preserving the legacy of the 90s Japanese Domestic Market. <br />Authentic. Raw. Unfiltered.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a href="#portfolio" className="w-full md:w-auto bg-brand-accent text-white px-12 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 group neon-border">
              Enter Gallery <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="w-full md:w-auto border border-brand-accent/30 text-brand-accent px-12 py-4 font-bold uppercase tracking-widest hover:bg-brand-accent/10 transition-all">
              The Archive
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-16 left-0 right-0 z-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[
            { value: '347+', label: 'Builds Documented', jp: '建物' },
            { value: '12', label: 'Countries', jp: '国' },
            { value: '90s', label: 'JDM Era Focus', jp: '年代' },
          ].map(({ value, label, jp }) => (
            <div key={label} className="border-t border-brand-accent/20 pt-4">
              <div className="text-2xl font-bold text-brand-accent font-mono">{value}</div>
              <div className="text-[9px] font-mono text-brand-muted uppercase tracking-widest">{label}</div>
              <div className="text-[8px] font-mono text-brand-muted/40 mt-1">{jp}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhotoGallery = ({ onCarClick }: { onCarClick: (car: Car) => void }) => {
  return (
    <section id="portfolio" className="py-24 px-6 bg-brand-bg relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-accent/50 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-brand-accent rounded-full" />
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">Visual Archive // 視覚的アーカイブ</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl uppercase">The <span className="text-brand-accent">Legends</span></h2>
            <p className="text-brand-muted font-mono text-xs uppercase tracking-widest mt-3 max-w-md">Six icons. Six stories. Shot on location across Japan.</p>
          </div>
          <button className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 hover:text-brand-accent transition-colors border-b border-brand-accent/20 pb-1">
            Browse Full Catalog <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CARS.map((car, index) => (
            <motion.div 
              key={car.id} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.1 }} 
              viewport={{ once: true }}
              className="group relative aspect-[4/5] overflow-hidden tech-border bg-brand-card cursor-pointer"
              onClick={() => onCarClick(car)}
            >
              <img src={car.url} alt={car.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-70" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest mb-1 block">{car.category}</span>
                  <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">{car.title}</h3>
                  <span className="font-mono text-[9px] text-brand-muted/60 uppercase tracking-widest block mb-3">{car.spec}</span>
                  <div className="h-px w-0 group-hover:w-full bg-brand-accent transition-all duration-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VideoSection = ({ onViewAll }: { onViewAll: () => void }) => {
  return (
    <section id="video" className="py-24 px-6 bg-brand-card relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">映像制作 // Film Division</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl uppercase mb-6 leading-tight">Cinematic <br /><span className="text-brand-accent italic">Aftermovies</span></h2>
            <p className="text-brand-muted text-lg mb-8 leading-relaxed">Capturing the raw energy of Japan's automotive gatherings. Sound, motion, atmosphere — unfiltered.</p>
            <div className="space-y-4 mb-10 flex flex-col items-center lg:items-start">
              {['4K 120FPS High-Bitrate Delivery', 'Period-Correct Colour Grade', 'Custom JDM Sound Design', 'Drone // Chase Car Coverage'].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
                  <span className="text-sm font-mono uppercase tracking-widest">{feature}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => onViewAll()}
              className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-brand-accent transition-all flex items-center gap-2 mx-auto lg:mx-0"
            >
              Browse Cinema <Play className="w-4 h-4 fill-current" />
            </button>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative aspect-video tech-border group cursor-pointer">
            <img src="/gallery_rx7.png" alt="Film" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full border border-white/30 flex items-center justify-center group-hover:scale-110 group-hover:border-brand-accent transition-all duration-500">
                <Play className="w-8 h-8 text-white fill-white group-hover:text-brand-accent group-hover:fill-brand-accent transition-colors" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ArticlesSection = ({ onArticleClick }: { onArticleClick: (art: Article) => void }) => {
  return (
    <section id="articles" className="py-24 px-6 bg-brand-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-2 h-2 bg-brand-accent rounded-full" />
            <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">編集部 // Editorial</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl uppercase">Editorial <span className="text-brand-accent">Insights</span></h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((post) => (
            <article key={post.id} className="group cursor-pointer" onClick={() => onArticleClick(post)}>
              <div className="aspect-[16/10] overflow-hidden mb-6 tech-border relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3"><span className="font-mono text-[9px] uppercase tracking-widest bg-brand-accent text-black px-2 py-1">{post.tag}</span></div>
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">{post.date}</span>
                <div className="h-px flex-1 bg-brand-border" />
              </div>
              <h3 className="font-display text-xl uppercase mb-3 group-hover:text-brand-accent transition-colors leading-snug">{post.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-4">{post.excerpt}</p>
              <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 text-brand-accent group-hover:translate-x-2 transition-transform">
                Read Article <ChevronRight className="w-3 h-3" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-brand-card">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-display text-4xl md:text-5xl uppercase mb-6">Book a <span className="text-brand-accent">Shoot</span></h2>
          <p className="text-brand-muted mb-10 leading-relaxed">Ready to immortalise your build? Private shoots, event coverage — we're here.</p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-brand-accent" />
              <div><p className="font-mono text-[10px] text-brand-muted uppercase mb-1">Email</p><p className="text-lg font-bold">hello@oldcool.media</p></div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-brand-accent" />
              <div><p className="font-mono text-[10px] text-brand-muted uppercase mb-1">Base</p><p className="text-lg font-bold">Tokyo // Osaka // LA</p></div>
            </div>
            <div className="flex items-start gap-4">
              <Calendar className="w-5 h-5 text-brand-accent" />
              <div><p className="font-mono text-[10px] text-brand-muted uppercase mb-1">Booking</p><p className="text-lg font-bold">Spring 2026 Open</p></div>
            </div>
          </div>
        </div>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input className="w-full bg-brand-bg border border-brand-border p-4 text-sm focus:border-brand-accent outline-none" placeholder="Name" />
            <input className="w-full bg-brand-bg border border-brand-border p-4 text-sm focus:border-brand-accent outline-none" placeholder="Email" />
          </div>
          <input className="w-full bg-brand-bg border border-brand-border p-4 text-sm focus:border-brand-accent outline-none" placeholder="Your Car" />
          <textarea rows={4} className="w-full bg-brand-bg border border-brand-border p-4 text-sm focus:border-brand-accent outline-none" placeholder="Message" />
          <button className="w-full bg-brand-accent text-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-all">Send Inquiry</button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 bg-brand-bg border-t border-brand-border">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2"><span className="text-brand-accent font-black text-lg rotate-45">古</span><span className="font-mono font-bold text-lg uppercase">Old-Cool</span></div>
      <div className="flex gap-8"><Instagram className="w-5 h-5" /><Twitter className="w-5 h-5" /><Youtube className="w-5 h-5" /></div>
      <div className="font-mono text-[10px] text-brand-muted uppercase tracking-widest text-center md:text-right space-y-1">
        <div>&copy; 2026 Old-Cool Media Collective.</div>
        <div>Powered by <a href="https://prikichilabs.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-accent transition-colors">Prikichi Labs</a></div>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [view, setView] = useState<'home' | 'car' | 'article' | 'video-gallery'>('home');
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const handleCarClick = (car: Car) => {
    setSelectedCar(car);
    setView('car');
  };

  const handleArticleClick = (art: Article) => {
    setSelectedArticle(art);
    setView('article');
  };

  const handleHome = () => setView('home');

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-black">
      <Navbar onHome={handleHome} />
      
      {view === 'home' && (
        <main>
          <Hero />
          <TickerStrip />
          <PhotoGallery onCarClick={handleCarClick} />
          <VideoSection onViewAll={() => setView('video-gallery')} />
          <ArticlesSection onArticleClick={handleArticleClick} />
          <Contact />
        </main>
      )}

      {view === 'car' && selectedCar && (
        <CarGalleryView car={selectedCar} onBack={handleHome} onCarClick={handleCarClick} />
      )}

      {view === 'article' && selectedArticle && (
        <ArticleView article={selectedArticle} onBack={handleHome} onCarClick={handleCarClick} />
      )}

      {view === 'video-gallery' && (
        <VideoGalleryView onBack={handleHome} />
      )}

      <Footer />
    </div>
  );
}
