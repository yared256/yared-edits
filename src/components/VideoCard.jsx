import { useState } from "react";
import { motion } from "framer-motion";

// Lightweight YouTube player: shows only the thumbnail until clicked, then
// loads the iframe with autoplay. No heavy YouTube JS is loaded up-front,
// so the Works page opens instantly even with many videos.
export default function VideoCard({ id, title, index = 0 }) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/hq720.jpg`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className={`group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-sky/20 bg-navy-800 shadow-[0_20px_60px_-25px_rgba(109,179,242,0.35)] transition-colors hover:border-sky/60 sm:rounded-3xl ${playing ? "col-span-2 md:col-span-1" : ""}`}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-sky"
        >
          <img
            src={thumb}
            alt={title}
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
            onError={() => setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/20" />
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sky/90 text-navy-900 shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="absolute bottom-3 left-3 right-3 line-clamp-2 text-left font-display text-xs leading-snug tracking-wide text-sky-soft sm:bottom-4 sm:left-4 sm:right-4 sm:text-sm">
            {title}
          </span>
        </button>
      )}
    </motion.div>
  );
}
