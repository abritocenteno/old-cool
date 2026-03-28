import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Play, X, Clock, MapPin, Youtube } from 'lucide-react';
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Video, VIDEOS as STATIC_VIDEOS } from './data';

interface Props {
  onBack: () => void;
}

export const VideoGalleryView: React.FC<Props> = ({ onBack }) => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const convexVideos = useQuery(api.videos.list);
  
  // Use Convex data if available, otherwise fall back to static data for safety
  const videos = (convexVideos?.length ?? 0) > 0 ? convexVideos! : STATIC_VIDEOS;

  return (
    <div className="min-h-screen bg-brand-bg pt-32 pb-24 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <button
              onClick={onBack}
              className="relative z-[60] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors group mb-6"
            >
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
              Back to Terminal
            </button>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
              <span className="font-mono text-[10px] text-brand-accent uppercase tracking-widest">映像アーカイブ // Cinema Archives</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl uppercase leading-tight neon-glow">
              Cinematic <span className="text-brand-accent italic">Gallery</span>
            </h1>
          </div>
          <p className="max-w-md text-brand-muted font-mono text-xs uppercase tracking-widest leading-relaxed border-l border-brand-accent/30 pl-6">
            A curated selection of the finest JDM cinematic storytelling. 4K high-bitrate delivery. Authentic soundscapes. Unmatched atmosphere.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video, i) => (
            <motion.div
              key={video.id ?? (video as any)._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-video overflow-hidden tech-border cursor-pointer bg-brand-card"
              onClick={() => setSelectedVideo(video)}
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-16 h-16 rounded-full border border-brand-accent/50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                  <Play className="w-6 h-6 text-brand-accent fill-brand-accent" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[9px] text-brand-accent uppercase tracking-widest flex items-center gap-2">
                    <Clock className="w-3 h-3" /> {video.duration}
                  </span>
                  <span className="font-mono text-[9px] text-brand-muted uppercase tracking-widest flex items-center gap-2">
                    <MapPin className="w-3 h-3" /> {video.location}
                  </span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-tight group-hover:text-brand-accent transition-colors">
                  {video.title}
                </h3>
              </div>
              
              <div className="absolute inset-0 border border-brand-accent/0 group-hover:border-brand-accent/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 backdrop-blur-md"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black tech-border overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={selectedVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button
                className="absolute -top-12 right-0 md:top-6 md:right-6 text-white hover:text-brand-accent transition-colors flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest"
                onClick={() => setSelectedVideo(null)}
              >
                Close Cinema <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
