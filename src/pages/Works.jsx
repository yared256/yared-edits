import { motion } from "framer-motion";
import VideoCard from "../components/VideoCard";
import { VIDEOS } from "../data";

export default function Works() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-36">
      <div className="glow-blob -right-20 top-24 h-80 w-80 bg-sky/15" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="rounded-full border border-sky/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-sky-soft">
            Selected Works
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-white md:text-7xl">
            Short-form edits
            <br />
            <span className="text-sky">that get watched.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-sky-soft/90">
            A selection of my recent work. Tap any video to play it right here.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {VIDEOS.map((v, i) => (
            <VideoCard key={v.id} {...v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
